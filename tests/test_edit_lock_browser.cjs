// Uses an existing Playwright/WebKit installation, with no production writes.
const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path');
const {webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const service=spawn(process.env.PYTHON||'python3',[path.join(__dirname,'edit_lock_fixture.py')],{stdio:['pipe','pipe','pipe']});
 let errors='';service.stderr.on('data',b=>errors+=b);
 try{
 const config=await new Promise((resolve,reject)=>{let buf='';service.stdout.on('data',b=>{buf+=b;for(const line of buf.split('\n'))try{if(line.startsWith('{'))return resolve(JSON.parse(line))}catch{}});service.on('exit',()=>reject(Error(errors)));setTimeout(()=>reject(Error(errors||'fixture timeout')),15000).unref()});
 const browser=await webkit.launch({headless:true,...(process.env.WEBKIT_EXECUTABLE?{executablePath:process.env.WEBKIT_EXECUTABLE}:{})});
 try{
 const context=await browser.newContext({viewport:{width:1250,height:900}});
 // Reproduce the old identity shared by both iframes, including existing users.
 await context.addInitScript(()=>sessionStorage.setItem('mmtable-presence-session-v1','legacy-shared-session'));
 const page=await context.newPage(),pageErrors=[],saves=[];page.on('pageerror',e=>pageErrors.push(e.message));
 page.on('response',r=>{if(new URL(r.url()).pathname==='/api/layout'&&r.request().method()==='POST')saves.push({status:r.status(),body:JSON.parse(r.request().postData())})});
 const origin='http://127.0.0.1:'+config.port;
 await page.goto(origin+'/__test/login');
 const a=await page.locator('#a').elementHandle().then(e=>e.contentFrame());
 const ready=f=>f.waitForFunction(id=>typeof currentDocumentId!=='undefined'&&currentDocumentId===id,config.docId);
 await ready(a);await a.locator('.doc-mode-btn[data-mode="edit"]').click();await a.waitForFunction(()=>canEditCurrentDocument());
 await a.evaluate(()=>{createShapeRectangle({text:'initial',x:1100,y:1100,width:300,height:160});scheduleLayoutSave({immediate:true})});
 const idle=()=>a.waitForFunction(()=>!pendingPersistTimer&&!documentSaveQueue.isBusy(documentSaveKey())&&!documentDrafts.read(documentSaveKey()));await idle();
 const sid=await a.evaluate(()=>ensurePresenceSessionId());
 await page.evaluate(id=>{const b=document.createElement('iframe');b.id='b';b.src='/d/'+id+'?embed=sfera';document.body.append(b)},config.docId);
 const b=await page.locator('#b').elementHandle().then(e=>e.contentFrame());await ready(b);
 assert.notEqual(await b.evaluate(()=>ensurePresenceSessionId()),sid,'Same-tab iframes must have independent lock identities');
 await b.evaluate(()=>beatDocumentPresence());
 await a.evaluate(()=>beatDocumentPresence());assert.equal(await a.evaluate(()=>canEditCurrentDocument()),true,'Second view iframe must not release the first editor lock');
 const edit=async text=>{await a.evaluate(()=>startInlineShapeEditing(document.querySelector('.shape-rect')));await a.locator('.shape-rect .shape-text[contenteditable="true"]').fill(text)};
 await edit('After second iframe');await idle();
 // Expire the lock AFTER input focus/visibility events and before this save.
 await edit('After background suspension');
 const count=saves.length;
 await a.evaluate(async()=>{await fetch('/__test/expire',{method:'POST'});await persistCurrentDocument()});await idle();
 assert.deepEqual(saves.slice(count).map(s=>s.status),[403,200]);
 assert.equal(saves[count].body.baseUpdatedAt,saves[count+1].body.baseUpdatedAt,'Retry must retain the original optimistic version');
 assert.deepEqual(saves[count].body.layout,saves[count+1].body.layout);
 assert.equal(await a.locator('#document-save-notice').count(),0);
 const saved=()=>a.evaluate(async id=>(await (await fetch('/api/docs/'+id)).json()).document,config.docId);
 assert.match(JSON.stringify((await saved()).layout),/After background suspension/);
 // Releasing/unloading a second iframe leaves the actual writer working.
 await b.evaluate(()=>stopDocumentPresence());await page.locator('#b').evaluate(e=>e.remove());
 await edit('After second iframe closed');await idle();
 // Resume explicitly renews an expired lock and persists outstanding changes.
 await edit('Focus resume');await a.evaluate(async()=>{clearTimeout(pendingPersistTimer);pendingPersistTimer=null;await fetch('/__test/expire',{method:'POST'});await resumeDocumentPresence()});await idle();
 assert.match(JSON.stringify((await saved()).layout),/Focus resume/);
 // Acknowledged edits reopen without a spurious recovery banner.
 await a.goto(origin+'/d/'+config.docId+'?embed=sfera');await ready(a);
 assert.equal(await a.locator('#document-save-notice[data-reason="recovery"]').count(),0);
 assert.match(await a.locator('.shape-rect .shape-text').innerText(),/Focus resume/);
 await a.locator('.doc-mode-btn[data-mode="edit"]').click();await a.waitForFunction(()=>canEditCurrentDocument());
 // A response from a departed document must not enable editing in the next one.
 let holdPresence=false,releasePresence,receivedPresence;
 await context.route('**/api/docs/*/presence',async route=>{
   if(!holdPresence)return route.continue();
   holdPresence=false;const response=await route.fetch();receivedPresence();
   await new Promise(resolve=>releasePresence=resolve);await route.fulfill({response});
 });
 const received=new Promise(resolve=>receivedPresence=resolve);holdPresence=true;
 await a.evaluate(()=>{window.__oldPresence=beatDocumentPresence()});await received;
 await a.evaluate(()=>{currentDocumentId='different-test-document';documentOpenMode='view';editLockOwned=false});
 releasePresence();await a.evaluate(()=>window.__oldPresence);
 assert.equal(await a.evaluate(()=>editLockOwned),false);
 assert.equal(await a.evaluate(()=>documentOpenMode),'view');
 await a.evaluate(id=>{currentDocumentId=id;documentOpenMode='edit';editLockOwned=true},config.docId);
 // Even after lock reacquisition, a changed server version MUST return 409.
 await edit('Local conflict survives');
 await a.evaluate(async()=>{await fetch('/__test/expire',{method:'POST'});await fetch('/__test/advance',{method:'POST'});try{await persistCurrentDocument()}catch{}});
 await a.locator('#document-save-notice[data-reason="conflict"]').waitFor();
 assert.match(await a.locator('.shape-rect .shape-text').innerText(),/Local conflict survives/);
 assert.doesNotMatch(JSON.stringify((await saved()).layout),/Local conflict survives/);
 assert.equal(await a.evaluate(()=>documentSaveQueue.isBlocked(documentSaveKey())),true);
 const discard = a.getByRole('button',{name:'Выйти без сохранения',exact:true});
 const beforeDiscard = await saved(), postCount = saves.length;
 await context.route('**/api/docs/'+config.docId, route=>route.fulfill({status:503,json:{error:'offline'}}),{times:1});
 await discard.click();
 await a.waitForFunction(()=>!documentEditSyncPending);
 assert.ok(await a.evaluate(()=>documentDrafts.read(documentSaveKey())));
 assert.match(await a.locator('.shape-rect .shape-text').innerText(),/Local conflict survives/);
 await discard.click();
 await a.waitForFunction(()=>!documentEditSyncPending && documentOpenMode==='view' && !editLockOwned);
 assert.equal(await a.locator('#document-save-notice').count(),0);
 assert.equal(await a.evaluate(()=>documentDrafts.read(documentSaveKey())),null);
 assert.equal(await a.evaluate(()=>documentSaveQueue.isBlocked(documentSaveKey())),false);
 assert.match(await a.locator('.shape-rect .shape-text').innerText(),/Focus resume/);
 assert.equal(saves.length,postCount);
 assert.deepEqual(await saved(),beforeDiscard);
 await a.goto(origin+'/d/'+config.docId+'?embed=sfera');await ready(a);
 await a.waitForFunction(()=>presenceTimer && !documentRecoveryPendingKey);
 assert.equal(await a.locator('#document-save-notice').count(),0);
 await a.locator('.doc-mode-btn[data-mode="edit"]').click();await a.waitForFunction(()=>canEditCurrentDocument());
 await edit('Local conflict survives');
 // A different editor's live lock cannot be taken over or retried as our own.
 await a.evaluate(async()=>{clearTimeout(pendingPersistTimer);pendingPersistTimer=null;documentSaveQueue.setVersion(documentSaveKey(),currentDocumentUpdatedAt);await fetch('/__test/steal',{method:'POST'});try{await persistCurrentDocument()}catch{}});
 await a.locator('#document-save-notice[data-reason="locked"]').waitFor();
 assert.equal(saves.at(-1).status,403);
 assert.equal(await a.evaluate(()=>documentOpenMode),'view');
 assert.match(await a.evaluate(()=>JSON.stringify(documentDrafts.read(documentSaveKey()).layout)),/Local conflict survives/);
 assert.deepEqual(pageErrors,[]);
 console.log('PASS: real same-origin iframes use distinct identities; viewer/close cannot release writer; expired lock 403→200 with same payload/base; focus resume saves draft; 409 and another writer preserve local changes');
 }finally{await browser.close()}
 }finally{service.stdin.end();if(service.exitCode===null)await new Promise(resolve=>service.on('exit',resolve))}
})().catch(e=>{console.error(e);process.exitCode=1});
