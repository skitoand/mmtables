"""Tests for exclusive edit lock + optimistic layout versioning."""

from __future__ import annotations

import os
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))


class SafeCollabSaveTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._tmpdir = tempfile.TemporaryDirectory()
        cls.db_path = os.path.join(cls._tmpdir.name, "test_workspace.db")
        import server as srv

        cls.srv = srv
        srv.DB_PATH = cls.db_path
        srv._init_db()

    @classmethod
    def tearDownClass(cls):
        cls._tmpdir.cleanup()

    def setUp(self):
        self.client = self.srv.app.test_client()
        self.email = "collab-a@example.com"
        conn = self.srv._db()
        self.srv._upsert_user(
            conn,
            self.email,
            name="Collab A",
            password_hash=self.srv._hash_password("test-pass-123"),
            auth_provider="password",
        )
        conn.commit()
        conn.close()
        with self.client.session_transaction() as sess:
            sess["email"] = self.email
            sess["name"] = "Collab A"

    def _blank_layout(self):
        return {
            "schemaVersion": 3,
            "activeSheetId": 1,
            "sheets": [
                {
                    "id": 1,
                    "name": "Лист 1",
                    "layout": {
                        "schemaVersion": 2,
                        "zoom": 1,
                        "zCounter": 10,
                        "windowCounter": 1,
                        "shapeCounter": 1,
                        "groupCounter": 1,
                        "frameCounter": 1,
                        "bpProcessCounter": 1,
                        "windows": [],
                        "shapes": [{"id": "shape_1", "type": "shape-rect", "x": 10, "y": 10, "w": 100, "h": 40}],
                        "connectors": [],
                    },
                }
            ],
        }

    def _acquire_edit(self, doc_id, session_id):
        post = self.client.post(
            f"/api/docs/{doc_id}/presence",
            json={"sessionId": session_id, "mode": "edit"},
        )
        self.assertEqual(post.status_code, 200, post.get_data(as_text=True))
        body = post.get_json()
        self.assertTrue(body.get("lockAcquired"), body)
        self.assertEqual(body.get("mode"), "edit")
        return body

    def test_transfer_permissions_and_stale_requests(self):
        doc = self.client.post("/api/docs", json={"name": "Transfer", "layout": self._blank_layout()}).get_json()["document"]
        key = doc["id"]
        url = f"/api/docs/{key}"
        editor = self.srv.app.test_client()
        email = "transfer-b@example.com"
        with editor.session_transaction() as sess:
            sess["email"] = email
            sess["name"] = "Сергей"

        def grant(role):
            reply = self.client.post(url + "/access", json={"email": email, "role": role})
            self.assertEqual(reply.status_code, 200)

        def transfer(client, sid, action, **kwargs):
            return client.post(url + "/edit-transfer", json=dict(sessionId=sid, action=action, **kwargs))

        self._acquire_edit(key, "owner")
        target = dict(holderId="owner", holderEmail=self.email)
        grant("reader")
        self.assertEqual(transfer(editor, "b", "request", **target).status_code, 403)
        grant("editor")
        self.assertEqual(transfer(editor, "b", "force", **target).status_code, 403)
        # Knowing the holder's tab ID cannot grant editing, release the lock, or save.
        self.assertFalse(editor.post(url + "/presence", json={"sessionId":"owner","mode":"edit"}).get_json()["lockAcquired"])
        self.assertTrue(editor.delete(url + "/presence", json={"sessionId":"owner"}).get_json()["editLock"])
        save = dict(documentId=key, sessionId="owner", baseUpdatedAt=doc["updatedAt"], layout=self._blank_layout())
        self.assertEqual(editor.post("/api/layout", json=save).status_code, 403)
        rid = transfer(editor, "b", "request", **target).get_json()["requestId"]
        self.assertEqual(transfer(editor, "owner", "approve", requestId=rid).status_code, 403)
        grant("reader")
        self.assertEqual(transfer(self.client, "owner", "approve", requestId=rid).status_code, 409)
        grant("editor")
        rid = transfer(editor, "b", "request", **target).get_json()["requestId"]
        self.assertEqual(transfer(editor, "b", "cancel", requestId=rid).status_code, 200)
        self.assertEqual(transfer(self.client, "owner", "approve", requestId=rid).status_code, 409)
        rid = transfer(editor, "b", "request", **target).get_json()["requestId"]
        self.assertEqual(transfer(self.client, "owner", "approve", requestId=rid).status_code, 200)
        self.assertEqual(self.client.post("/api/layout", json=save).status_code, 403)
        self.assertEqual(transfer(self.client, "owner", "force", **target).status_code, 409)
        def force():
            return transfer(self.client, "owner", "force", holderId="b", holderEmail=email).get_json()["requestId"]

        rid = force()
        self.assertEqual(self.client.post("/api/layout", json=save).status_code, 403)
        self.assertEqual(transfer(editor, "b", "approve", requestId=rid).status_code, 409)
        beat = editor.post(url + "/presence", json={"sessionId":"b", "mode":"edit", "heartbeat":True}).get_json()
        self.assertEqual(beat["saveForTransfer"], rid)
        self.assertIsNone(beat["editRequest"])
        save.update(sessionId="b", transferRequestId=rid)
        stale = dict(save, baseUpdatedAt="stale")
        self.assertEqual(editor.post("/api/layout", json=stale).status_code, 409)
        self.assertEqual(self.client.post("/api/layout", json=dict(save, sessionId="owner")).status_code, 403)
        conn = self.srv._db()
        conn.execute("UPDATE edit_requests SET created_at=datetime('now','-31 seconds') WHERE id=?", (rid,))
        conn.commit()
        conn.close()
        late = editor.post("/api/layout", json=save).get_json()
        self.assertFalse(late["transferred"])
        rid = force()
        save.update(baseUpdatedAt=late["updatedAt"], transferRequestId=rid)
        save["layout"]["sheets"][0]["layout"]["shapes"][0]["x"] = 777
        final = editor.post("/api/layout", json=save).get_json()
        self.assertTrue(final["transferred"])
        self.assertEqual(editor.post("/api/layout", json=save).status_code, 403)
        current = self.client.get(url).get_json()["document"]["layout"]
        self.assertEqual(current["sheets"][0]["layout"]["shapes"][0]["x"], 777)
        self.assertTrue(self._acquire_edit(key, "owner")["lockAcquired"])

    def test_atomic_conflict_blocks_stale_save(self):
        create = self.client.post("/api/docs", json={"name": "Collab Doc", "layout": self._blank_layout()})
        self.assertEqual(create.status_code, 200, create.get_data(as_text=True))
        doc = create.get_json()["document"]
        doc_id = doc["id"]
        base = doc["updatedAt"]
        self.assertTrue(base)
        sid = "sess-atomic-1"
        self._acquire_edit(doc_id, sid)

        layout_a = self._blank_layout()
        layout_a["sheets"][0]["layout"]["shapes"][0]["x"] = 50
        ok = self.client.post(
            "/api/layout",
            json={
                "documentId": doc_id,
                "layout": layout_a,
                "baseUpdatedAt": base,
                "sessionId": sid,
            },
        )
        self.assertEqual(ok.status_code, 200, ok.get_data(as_text=True))
        new_base = ok.get_json()["updatedAt"]
        self.assertTrue(new_base)

        layout_b = self._blank_layout()
        layout_b["sheets"][0]["layout"]["shapes"][0]["x"] = 999
        conflict = self.client.post(
            "/api/layout",
            json={
                "documentId": doc_id,
                "layout": layout_b,
                "baseUpdatedAt": base,
                "sessionId": sid,
            },
        )
        self.assertEqual(conflict.status_code, 409, conflict.get_data(as_text=True))
        body = conflict.get_json()
        self.assertEqual(body.get("error"), "conflict")

        got = self.client.get(f"/api/docs/{doc_id}")
        self.assertEqual(got.status_code, 200)
        shapes = got.get_json()["document"]["layout"]["sheets"][0]["layout"]["shapes"]
        self.assertEqual(shapes[0]["x"], 50)

    def test_save_without_lock_rejected(self):
        create = self.client.post("/api/docs", json={"name": "Lock Req", "layout": self._blank_layout()})
        self.assertEqual(create.status_code, 200, create.get_data(as_text=True))
        doc = create.get_json()["document"]
        doc_id = doc["id"]
        base = doc["updatedAt"]

        denied = self.client.post(
            "/api/layout",
            json={
                "documentId": doc_id,
                "layout": self._blank_layout(),
                "baseUpdatedAt": base,
            },
        )
        self.assertEqual(denied.status_code, 403, denied.get_data(as_text=True))
        self.assertEqual(denied.get_json().get("error"), "lock_required")

    def test_second_session_cannot_acquire_edit_lock(self):
        create = self.client.post("/api/docs", json={"name": "Exclusive", "layout": self._blank_layout()})
        self.assertEqual(create.status_code, 200, create.get_data(as_text=True))
        doc_id = create.get_json()["document"]["id"]

        first = self._acquire_edit(doc_id, "sess-a")
        self.assertTrue(first.get("lockAcquired"))

        second = self.client.post(
            f"/api/docs/{doc_id}/presence",
            json={"sessionId": "sess-b", "mode": "edit"},
        )
        self.assertEqual(second.status_code, 200, second.get_data(as_text=True))
        body = second.get_json()
        self.assertFalse(body.get("lockAcquired"))
        self.assertEqual(body.get("mode"), "view")
        self.assertEqual(body.get("editLock", {}).get("sessionId"), "sess-a")
        self.assertEqual(body.get("editLock", {}).get("name"), "Collab A")

    def test_resume_own_and_partial_save(self):
        doc = self.client.post("/api/docs", json={"name": "Move", "layout": self._blank_layout()}).get_json()["document"]
        url = "/api/docs/" + doc["id"]
        self._acquire_edit(doc["id"], "old")
        resume = {"sessionId": "new", "mode": "edit", "resumeOwn": True}
        self.assertTrue(self.client.post(url + "/presence", json=resume).get_json()["lockAcquired"])
        old = dict(resume, sessionId="old", heartbeat=True)
        self.assertFalse(self.client.post(url + "/presence", json=old).get_json()["lockAcquired"])
        save = {"documentId": doc["id"], "baseUpdatedAt": doc["updatedAt"], "sessionId": "new",
                "changes": [{"path": ["sheets", 0, "layout", "shapes", 0, "x"], "value": 55}]}
        result = self.client.post("/api/layout", json=save)
        self.assertEqual(result.status_code, 200, result.get_data(as_text=True))
        self.assertEqual(self.client.post("/api/layout", json=save).status_code, 409)
        expected = self._blank_layout()
        expected["sheets"][0]["layout"]["shapes"][0]["x"] = 55
        self.assertEqual(self.client.get(url).get_json()["document"]["layout"], expected)
        conn = self.srv._db()
        events = conn.execute("SELECT event,context FROM document_activity WHERE document_id=? ORDER BY id", (doc["id"],)).fetchall()
        conn.close()
        self.assertIn("resume", [r["event"] for r in events])
        self.assertIn("shape_1", events[-1]["context"])

    def test_view_mode_does_not_hold_lock(self):
        create = self.client.post("/api/docs", json={"name": "View Only", "layout": self._blank_layout()})
        self.assertEqual(create.status_code, 200, create.get_data(as_text=True))
        doc_id = create.get_json()["document"]["id"]

        view = self.client.post(
            f"/api/docs/{doc_id}/presence",
            json={"sessionId": "sess-view", "mode": "view"},
        )
        self.assertEqual(view.status_code, 200, view.get_data(as_text=True))
        body = view.get_json()
        self.assertFalse(body.get("lockAcquired"))
        self.assertEqual(body.get("mode"), "view")
        self.assertIsNone(body.get("editLock"))

        # Another session can still take edit.
        edit = self._acquire_edit(doc_id, "sess-edit")
        self.assertTrue(edit.get("lockAcquired"))

    def test_edit_lock_expires_after_ttl(self):
        create = self.client.post("/api/docs", json={"name": "TTL Doc", "layout": self._blank_layout()})
        self.assertEqual(create.status_code, 200, create.get_data(as_text=True))
        doc_id = create.get_json()["document"]["id"]
        self._acquire_edit(doc_id, "sess-old")

        conn = self.srv._db()
        conn.execute(
            """
            UPDATE document_edit_locks
            SET last_seen = datetime('now', ?)
            WHERE document_id = ?
            """,
            (f"-{self.srv.EDIT_LOCK_TTL_SECONDS + 5} seconds", doc_id),
        )
        conn.commit()
        conn.close()

        takeover = self.client.post(
            f"/api/docs/{doc_id}/presence",
            json={"sessionId": "sess-new", "mode": "edit"},
        )
        self.assertEqual(takeover.status_code, 200, takeover.get_data(as_text=True))
        body = takeover.get_json()
        self.assertTrue(body.get("lockAcquired"), body)
        self.assertEqual(body.get("mode"), "edit")

    def test_release_lock_on_delete_presence(self):
        create = self.client.post("/api/docs", json={"name": "Release", "layout": self._blank_layout()})
        self.assertEqual(create.status_code, 200, create.get_data(as_text=True))
        doc_id = create.get_json()["document"]["id"]
        self._acquire_edit(doc_id, "sess-rel")

        delete = self.client.delete(
            f"/api/docs/{doc_id}/presence",
            json={"sessionId": "sess-rel"},
        )
        self.assertEqual(delete.status_code, 200)
        self.assertIsNone(delete.get_json().get("editLock"))

        again = self._acquire_edit(doc_id, "sess-other")
        self.assertTrue(again.get("lockAcquired"))


if __name__ == "__main__":
    unittest.main()
