import unittest
from unittest.mock import patch
import server
from test_sfera_open_token import SferaOpenTokenTests

class SferaEmbedHeadersTests(unittest.TestCase):
    def test_only_document_embed_routes_allow_sfera(self):
        client=server.app.test_client()
        for route in ['/', '/d/abcdef123456', '/abcdef123456', '/abcdef123456/2', '/login?embed=sfera', '/?embed=sfera']:
            response=client.get(route)
            self.assertEqual(response.headers.get('X-Frame-Options'),'SAMEORIGIN',route)
        response=client.get('/abcdef123456?embed=sfera')
        self.assertEqual(response.status_code, 200)
        self.assertNotIn('X-Frame-Options',response.headers)
        self.assertEqual(response.headers['Content-Security-Policy'],"frame-ancestors 'self' https://sfera.crystalsystems.ru https://bz.crystalsystems.ru https://crm.crystalsystems.ru https://report.crystalsystems.ru https://vpn.finico.pro https://salesrecruitment.bitrix24.ru")
        self.assertNotIn('*',response.headers['Content-Security-Policy'])
        self.assertEqual(response.headers['Cache-Control'],'no-store')

class SferaEmbedTicketTests(SferaOpenTokenTests):
    def test_embed_flag_survives_ticket_exchange_without_forwarding_secret(self):
        server.consume_sfera_open_token=lambda token,doc:{'sferaUserId':'sfera_alice','email':'alice@example.test','name':'Alice','organizationId':'org_test','sferaDocumentId':'kbd_test','mmtableDocumentId':doc,'accessRole':'reader','expiresIn':90}
        response=self.client.get(f'/auth/sfera/open?token=secret-ticket&documentId={self.document_id}&embed=sfera')
        self.assertEqual(response.headers['Location'],f'/{self.document_id}?embed=sfera')
        self.assertNotIn('secret-ticket',response.headers['Location'])
        self.assertNotIn('X-Frame-Options',response.headers)

    def test_embed_cookie_survives_nested_frame_and_logout_deletes_partition(self):
        server.consume_sfera_open_token=lambda token,doc:{'sferaUserId':'sfera_alice','email':'alice@example.test','name':'Alice','organizationId':'org_test','sferaDocumentId':'kbd_test','mmtableDocumentId':doc,'accessRole':'reader','expiresIn':90}
        response=self.client.get(f'/auth/sfera/open?token=secret-ticket&documentId={self.document_id}&embed=sfera',base_url='https://localhost')
        cookie=response.headers.get('Set-Cookie','')
        for flag in ('SameSite=None','Secure','HttpOnly','Partitioned'):
            self.assertIn(flag,cookie)
        response=self.client.post('/auth/logout',base_url='https://localhost')
        cookie=response.headers.get('Set-Cookie','')
        for flag in ('Max-Age=0','SameSite=None','Secure','Partitioned'):
            self.assertIn(flag,cookie)

    def test_regular_ticket_keeps_normal_cookie_configuration(self):
        server.consume_sfera_open_token=lambda token,doc:{'sferaUserId':'sfera_alice','email':'alice@example.test','name':'Alice','organizationId':'org_test','sferaDocumentId':'kbd_test','mmtableDocumentId':doc,'accessRole':'reader','expiresIn':90}
        response=self.client.get(f'/auth/sfera/open?token=secret-ticket&documentId={self.document_id}')
        self.assertNotIn('Partitioned',response.headers.get('Set-Cookie',''))
        self.assertIn('SameSite='+server.app.config['SESSION_COOKIE_SAMESITE'],response.headers.get('Set-Cookie',''))

class SferaTicketClaimsTests(unittest.TestCase):
    def test_document_ticket_uses_its_own_audience(self):
        import io, json, sfera_sso
        claims={'issuer':'sfera','audience':'mmtable-open','email':'alice@example.test','mmtableDocumentId':'abcdef123456','accessRole':'editor'}
        with patch.dict('os.environ',{'SFERA_BRIDGE_SECRET':'test'}), patch.object(sfera_sso,'urlopen',return_value=io.BytesIO(json.dumps(claims).encode())):
            self.assertEqual(sfera_sso.consume_open_token('ticket','abcdef123456')['accessRole'],'editor')
    def test_regular_session_rejects_document_ticket(self):
        import io, json, sfera_sso
        claims={'issuer':'sfera','audience':'mmtable-open','email':'alice@example.test','mmtableDocumentId':'abcdef123456','accessRole':'editor'}
        with patch.dict('os.environ',{'SFERA_BRIDGE_SECRET':'test'}), patch.object(sfera_sso,'urlopen',return_value=io.BytesIO(json.dumps(claims).encode())):
            with self.assertRaises(PermissionError):sfera_sso.validate_session('user','alice@example.test')
