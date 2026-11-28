import hashlib
import hmac
import json
import os
import sqlite3
import tempfile
import time
import unittest

from flask import Flask

from sfera_bridge import init_sfera_bridge_tables
from sfera_sync import dispatch_mmtable_outbox, enqueue_mmtable_event, init_sfera_sync_tables, register_sfera_sync


class SferaSyncReceiverTests(unittest.TestCase):
    def setUp(self):
        self.database_file = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
        self.database_file.close()
        self.previous_secret = os.environ.get("SFERA_BRIDGE_SECRET")
        os.environ["SFERA_BRIDGE_SECRET"] = "sync-test-secret"
        connection = self.db()
        connection.executescript(
            """
            CREATE TABLE users (email TEXT PRIMARY KEY, name TEXT, auth_provider TEXT);
            CREATE TABLE user_documents (id TEXT PRIMARY KEY, email TEXT, name TEXT, layout_json TEXT, is_active INTEGER, updated_at TEXT);
            CREATE TABLE document_access (document_id TEXT, user_email TEXT, role TEXT);
            CREATE TABLE user_folders (id TEXT PRIMARY KEY, email TEXT, name TEXT, sort_order INTEGER, created_at TEXT, updated_at TEXT);
            CREATE TABLE sfera_user_identity_links (sfera_user_id TEXT PRIMARY KEY, mmtable_email TEXT);
            """
        )
        init_sfera_bridge_tables(connection)
        init_sfera_sync_tables(connection)
        connection.commit()
        connection.close()
        self.app = Flask(__name__)
        register_sfera_sync(
            self.app,
            {
                "db": self.db,
                "normalize_email": lambda value: str(value or "").strip().lower(),
                "upsert_user": self.upsert_user,
                "new_folder_id": lambda _connection: "folder-1",
            },
        )
        self.client = self.app.test_client()

    def tearDown(self):
        if self.previous_secret is None:
            os.environ.pop("SFERA_BRIDGE_SECRET", None)
        else:
            os.environ["SFERA_BRIDGE_SECRET"] = self.previous_secret
        os.unlink(self.database_file.name)

    def db(self):
        connection = sqlite3.connect(self.database_file.name)
        connection.row_factory = sqlite3.Row
        return connection

    def upsert_user(self, connection, email, name, auth_provider):
        connection.execute(
            "INSERT OR REPLACE INTO users(email, name, auth_provider) VALUES (?, ?, ?)", (email, name, auth_provider)
        )

    def signed_post(self, payload):
        raw_body = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        timestamp = str(int(time.time()))
        signature = hmac.new(
            b"sync-test-secret", timestamp.encode("utf-8") + b"." + raw_body, hashlib.sha256
        ).hexdigest()
        return self.client.post(
            "/api/sfera/sync/events",
            data=raw_body,
            content_type="application/json",
            headers={"X-Sfera-Bridge-Timestamp": timestamp, "X-Sfera-Bridge-Signature": signature},
        )

    def test_receiver_deduplicates_conflicts_and_rejects_stale_state(self):
        payload = {
            "sourceApp": "sfera", "event": "organization.updated", "organizationId": "org_1",
            "idempotencyKey": "org-event-1", "occurredAt": "2026-09-14T10:00:00+00:00",
            "data": {"id": "org_1", "name": "Crystal Systems", "updatedAt": "2026-09-14T10:00:00+00:00"},
        }
        self.assertEqual(self.signed_post(payload).status_code, 200)
        self.assertTrue(self.signed_post(payload).json["duplicate"])

        conflict = {**payload, "data": {"id": "org_1", "name": "Подмена", "updatedAt": "2026-09-14T10:00:00+00:00"}}
        self.assertEqual(self.signed_post(conflict).status_code, 409)

        older = {
            **payload,
            "idempotencyKey": "org-event-2",
            "occurredAt": "2026-09-14T09:00:00+00:00",
            "data": {"id": "org_1", "name": "Старое", "updatedAt": "2026-09-14T09:00:00+00:00"},
        }
        response = self.signed_post(older)
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json["stale"])
        connection = self.db()
        organization = connection.execute("SELECT name FROM sfera_organizations WHERE sfera_organization_id = 'org_1'").fetchone()
        connection.close()
        self.assertEqual(organization["name"], "Crystal Systems")

    def test_membership_creates_sfera_user_snapshot(self):
        payload = {
            "sourceApp": "sfera", "event": "membership.updated", "organizationId": "org_1",
            "idempotencyKey": "membership-event-1", "occurredAt": "2026-09-14T10:00:00+00:00",
            "data": {"id": "user_1", "userId": "user_1", "email": "member@example.test", "fullName": "Member", "role": "admin", "updatedAt": "2026-09-14T10:00:00+00:00"},
        }
        self.assertEqual(self.signed_post(payload).status_code, 200)
        connection = self.db()
        membership = connection.execute(
            "SELECT email, role, active FROM sfera_organization_memberships"
        ).fetchone()
        user = connection.execute("SELECT auth_provider FROM users WHERE email = ?", ("member@example.test",)).fetchone()
        connection.close()
        self.assertEqual((membership["email"], membership["role"], membership["active"]), ("member@example.test", "admin", 1))
        self.assertEqual(user["auth_provider"], "sfera")

    def test_reverse_outbox_retries_without_duplicate_event(self):
        connection = self.db()
        data = {"id": "mmt_doc_1", "title": "Таблица", "updatedAt": "2026-09-14T10:00:00+00:00"}
        first = enqueue_mmtable_event(connection, "document.updated", "org_1", "mmt_doc_1", data)
        self.assertEqual(
            first,
            enqueue_mmtable_event(connection, "document.updated", "org_1", "mmt_doc_1", data),
        )
        connection.commit()
        failed = dispatch_mmtable_outbox(
            connection, deliver_fn=lambda _payload: (_ for _ in ()).throw(RuntimeError("offline"))
        )
        self.assertEqual(failed, {"attempted": 1, "delivered": 0, "failed": 1})
        connection.execute("UPDATE sfera_sync_outbox SET next_attempt_at = '2000-01-01T00:00:00+00:00'")
        connection.commit()
        sent = []
        self.assertEqual(dispatch_mmtable_outbox(connection, deliver_fn=sent.append), {"attempted": 1, "delivered": 1, "failed": 0})
        self.assertEqual(sent[0]["idempotencyKey"], first)
        connection.close()

    def test_network_delivery_does_not_hold_batch_write_lock(self):
        connection = self.db()
        for name in ('one', 'two'):
            enqueue_mmtable_event(connection, 'document.updated', 'org_1', name, {'id': name})
        connection.commit()
        calls = []
        def deliver(payload):
            self.assertFalse(connection.in_transaction)
            concurrent = sqlite3.connect(self.database_file.name, timeout=0.05)
            try:
                concurrent.execute("UPDATE users SET name=name")
                concurrent.commit()
                self.assertEqual(concurrent.execute("SELECT count(*) FROM sfera_sync_outbox").fetchone()[0], 2)
            finally:
                concurrent.close()
            calls.append(payload['idempotencyKey'])
        result = dispatch_mmtable_outbox(connection, deliver_fn=deliver)
        self.assertEqual(result, {'attempted': 2, 'delivered': 2, 'failed': 0})
        self.assertEqual(len(calls), 2)
        self.assertFalse(connection.in_transaction)
        connection.close()

    def test_uncommitted_outbox_is_never_sent(self):
        connection = self.db()
        enqueue_mmtable_event(connection, 'document.updated', 'org_1', 'one', {'id': 'one'})
        with self.assertRaises(RuntimeError):
            dispatch_mmtable_outbox(connection, deliver_fn=lambda p: self.fail('Uncommitted event sent'))
        connection.rollback()
        connection.close()

    def test_document_title_sync_does_not_bump_canvas_updated_at(self):
        connection = self.db()
        connection.execute(
            """INSERT INTO user_documents(id, email, name, layout_json, is_active, updated_at)
               VALUES ('doc_local_1', 'owner@example.test', 'Старое имя', '{}', 1, '2026-09-14T09:00:00+00:00')"""
        )
        connection.execute(
            """INSERT INTO sfera_document_links(
                 sfera_document_id, sfera_organization_id, mmtable_document_id, owner_email, source_updated_at
               ) VALUES ('sfera_doc_1', 'org_1', 'doc_local_1', 'owner@example.test', '2026-09-14T09:00:00+00:00')"""
        )
        connection.commit()
        connection.close()

        payload = {
            "sourceApp": "sfera",
            "event": "document.updated",
            "organizationId": "org_1",
            "idempotencyKey": "doc-title-event-1",
            "occurredAt": "2026-09-14T10:00:00+00:00",
            "data": {
                "id": "sfera_doc_1",
                "title": "Новое имя из Сферы",
                "updatedAt": "2026-09-14T10:00:00+00:00",
            },
        }
        self.assertEqual(self.signed_post(payload).status_code, 200)

        connection = self.db()
        document = connection.execute(
            "SELECT name, updated_at FROM user_documents WHERE id = 'doc_local_1'"
        ).fetchone()
        connection.close()
        self.assertEqual(document["name"], "Новое имя из Сферы")
        self.assertEqual(document["updated_at"], "2026-09-14T09:00:00+00:00")


if __name__ == "__main__":
    unittest.main()
