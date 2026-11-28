import os
import tempfile
import unittest
from unittest.mock import patch

import server


class SferaOpenTokenTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.old_db_path = server.DB_PATH
        server.DB_PATH = os.path.join(self.temp_dir.name, "workspace.db")
        server._init_db()
        connection = server._db()
        self.document_id = "a" * 12
        connection.execute(
            "INSERT INTO user_documents(id, email, name, layout_json, is_active) VALUES (?, ?, ?, ?, 0)",
            (self.document_id, "owner@example.test", "From Sfera", '{"sheets": []}'),
        )
        connection.execute(
            """
            INSERT INTO sfera_document_links(
              sfera_document_id, sfera_organization_id, mmtable_document_id, owner_email
            ) VALUES (?, ?, ?, ?)
            """,
            ("kbd_test", "org_test", self.document_id, "owner@example.test"),
        )
        connection.commit()
        connection.close()
        self.client = server.app.test_client()
        self.original_consume = server.consume_sfera_open_token

    def tearDown(self):
        server.consume_sfera_open_token = self.original_consume
        server.DB_PATH = self.old_db_path
        self.temp_dir.cleanup()

    def test_ticket_creates_document_scoped_session_and_is_not_forwarded(self):
        server.consume_sfera_open_token = lambda _token, document_id: {
            "sferaUserId": "sfera_alice",
            "email": "alice@example.test",
            "name": "Alice",
            "organizationId": "org_test",
            "sferaDocumentId": "kbd_test",
            "mmtableDocumentId": document_id,
            "accessRole": "editor",
            "expiresIn": 90,
        }
        response = self.client.get(
            f"/auth/sfera/open?token=secret-ticket&documentId={self.document_id}",
            follow_redirects=False,
        )
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response.headers["Location"], f"/d/{self.document_id}")
        self.assertEqual(response.headers["Cache-Control"], "no-store")

        connection = server._db()
        access = connection.execute(
            "SELECT role FROM document_access WHERE document_id = ? AND user_email = ?",
            (self.document_id, "alice@example.test"),
        ).fetchone()
        connection.close()
        self.assertEqual(access["role"], "editor")

    def test_embedded_login_can_commit_while_another_request_reads(self):
        reader = server._db()
        try:
            self.assertEqual(reader.execute("PRAGMA journal_mode").fetchone()[0], "wal")
            reader.execute("BEGIN")
            reader.execute("SELECT * FROM user_documents").fetchall()
            self.test_ticket_creates_document_scoped_session_and_is_not_forwarded()
        finally:
            reader.rollback()
            reader.close()

    def test_document_bootstrap_reads_only_requested_metadata(self):
        self.test_ticket_creates_document_scoped_session_and_is_not_forwarded()
        with self.client.session_transaction() as session:
            session['auth_provider'] = 'password'
            session['email'] = 'alice@example.test'
        with patch.object(server, '_list_docs', side_effect=AssertionError('full catalog requested')):
            data = self.client.get('/api/me?documentId=' + self.document_id).get_json()
        self.assertTrue(data['authenticated'])
        self.assertEqual(data['activeDocumentId'], self.document_id)
        self.assertEqual(len(data['documents']), 1)
        self.assertNotIn('layout', data['documents'][0])
        denied = self.client.get('/api/me?documentId=' + 'b' * 12).get_json()
        self.assertIsNone(denied['activeDocumentId'])
        self.assertEqual(denied['documents'], [])

    def test_ticket_cannot_open_an_unlinked_document(self):
        server.consume_sfera_open_token = lambda _token, document_id: {
            "sferaUserId": "sfera_alice",
            "email": "alice@example.test",
            "name": "Alice",
            "organizationId": "org_test",
            "sferaDocumentId": "kbd_other",
            "mmtableDocumentId": document_id,
            "accessRole": "reader",
            "expiresIn": 90,
        }
        response = self.client.get(
            f"/auth/sfera/open?token=secret-ticket&documentId={self.document_id}",
            follow_redirects=False,
        )
        self.assertEqual(response.status_code, 302)
        self.assertIn("open_document_mismatch", response.headers["Location"])


if __name__ == "__main__":
    unittest.main()
