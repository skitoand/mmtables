import os
import tempfile
import unittest
from unittest.mock import patch

import server


class PublicReadTests(unittest.TestCase):
    def test_guest_and_new_account_can_read_until_revocation(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(
            server, "DB_PATH", os.path.join(folder, "workspace.db")
        ):
            server._init_db()
            owner = server.app.test_client()
            guest = server.app.test_client()
            account = server.app.test_client()
            for client, name in [(owner, "owner"), (account, "new")]:
                response = client.post("/auth/register", json={
                    "email": name + "@example.test", "password": "test-password"
                })
                self.assertEqual(response.status_code, 200)
            doc = owner.get("/api/me").json["activeDocumentId"]
            endpoint = f"/api/docs/{doc}/public-link"
            self.assertEqual(guest.get(f"/api/public/d/{doc}").status_code, 404)
            link = owner.post(endpoint, json={}).json["publicLink"]
            self.assertEqual(link["path"], f"/{doc}")
            token = link["token"]
            old_links = [f"/p/{token}", f"/p/{doc}/{token}"]
            for path in old_links:
                self.assertEqual(guest.get(path + "?sheet=1").location, f"/{doc}")
                self.assertEqual(guest.get(path + "?sheet=7").location, f"/{doc}/7")
            api = "/api/public/d" + link["path"]
            layout = owner.post(f"/api/docs/{doc}/activate").json["document"]["layout"]
            for client in (guest, account):
                data = client.get(api).json
                self.assertEqual(data["documentId"], doc)
                self.assertEqual(data["documentRole"], "reader")
                self.assertEqual(data["layout"], layout)
            self.assertEqual(account.post(f"/api/docs/{doc}/activate").status_code, 404)
            activate = f"/api/docs/{doc}/activate"
            for role in ("reader", "editor"):
                grant = owner.post(f"/api/docs/{doc}/access", json={
                    "email": "new@example.test", "role": role
                })
                self.assertEqual(grant.status_code, 200)
                self.assertEqual(account.post(activate).json["activeDocumentRole"], role)
                self.assertEqual(guest.get(api).json["documentRole"], "reader")
            self.assertEqual(owner.delete(endpoint).status_code, 200)
            for client in (guest, account):
                self.assertEqual(client.get(api).status_code, 404)
            self.assertEqual(account.post(activate).json["activeDocumentRole"], "editor")
            for path in old_links:
                self.assertEqual(guest.get(path).status_code, 404)
