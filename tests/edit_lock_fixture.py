"""Disposable MMTable service for real iframe/lock regression checks."""
import os
import sys
import tempfile
import threading
from pathlib import Path
from werkzeug.serving import make_server
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
os.environ['SFERA_SYNC_DELIVERY_ENABLED'] = '0'
import server as mm
from flask import redirect, session

temp = tempfile.TemporaryDirectory(prefix='test_mmtable_edit_lock_')
mm.DB_PATH = str(Path(temp.name) / 'test_workspace.db')
mm._init_db()
email = 'edit-lock@example.test'
c = mm.app.test_client()
conn = mm._db()
mm._upsert_user(conn, email, name='Fixture', password_hash=mm._hash_password('fixture'), auth_provider='password')
conn.commit(); conn.close()
with c.session_transaction() as sess:
    sess['email'] = email
layout = {'schemaVersion':3,'activeSheetId':1,'sheets':[{'id':1,'name':'Fixture','layout':{'shapes':[],'windows':[],'connectors':[]}}]}

@mm.app.route('/__test/login')
def login():
    session['email'] = email
    session['name'] = 'Fixture'
    return redirect('/__test/host')

@mm.app.route('/__test/host')
def host():
    return '<iframe id="a" style="width:1100px;height:750px" src="/d/'+doc_id+'?embed=sfera"></iframe>'

@mm.app.route('/__test/expire', methods=['POST'])
def expire():
    conn = mm._db()
    conn.execute("UPDATE document_edit_locks SET last_seen=datetime('now','-121 seconds') WHERE document_id=?",(doc_id,))
    conn.commit(); conn.close()
    return {'ok':True}

@mm.app.route('/__test/steal', methods=['POST'])
def steal():
    conn = mm._db()
    mm._release_edit_lock(conn, doc_id, conn.execute('SELECT session_id FROM document_edit_locks WHERE document_id=?',(doc_id,)).fetchone()[0])
    conn.commit()
    mm._acquire_edit_lock(conn, doc_id, email, 'Other editor', 'other-editor')
    conn.commit()
    conn.close()
    return {'ok':True}

@mm.app.route('/__test/advance', methods=['POST'])
def advance():
    conn = mm._db()
    row = conn.execute('SELECT * FROM user_documents WHERE id=?',(doc_id,)).fetchone()
    mm._atomic_update_layout(conn, doc_id, row['layout_json'], row['updated_at'])
    conn.close()
    return {'ok':True}

doc = c.post('/api/docs', json={'name':'Lock fixture','layout':layout}).get_json()['document']
doc_id = doc['id']

http = make_server('127.0.0.1',0,mm.app,threaded=True)
threading.Thread(target=http.serve_forever,daemon=True).start()
import json
print(json.dumps({'port':http.server_port,'docId':doc_id}),flush=True)
try: sys.stdin.read()
finally: http.shutdown();temp.cleanup()
