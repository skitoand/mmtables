const assert = require('node:assert/strict');
require('./workspace_browser.cjs')(async ({context, base}) => {
  const signup = await context.request.post(base + '/auth/register', {data:{email:'zoom@example.test', password:'zoom-test-123'}});
  assert.ok(signup.ok());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('dialog', d => d.accept());
  await page.goto(base);
  await page.waitForFunction(() => typeof currentDocumentId !== 'undefined' && currentDocumentId);
  await page.evaluate(async () => {
    await openDocumentById(currentDocumentId);
    await requestDocumentEditMode();
    const shape = createShapeRectangle({id:'seed',left:'80px',top:'80px',text:'Согласовать бюджет'},false);
    for(let i=1;i<160;i++) {
      const copy=shape.cloneNode(true);
      copy.dataset.shapeId=copy.dataset.connId='zoom-'+i;
      copy.style.left=80+i%16*245+'px';
      copy.style.top=80+Math.floor(i/16)*145+'px';
      shape.parentElement.append(copy);
    }
    updateDesktopExtent();
    markViewportInteracted();
    viewportEl.scrollTo(860,820);
  });
  await page.waitForTimeout(300);
  const metrics = await page.evaluate(async () => {
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
    const rect=viewportEl.getBoundingClientRect();
    const x=420,y=360;
    const initial=zoom;
    const anchor=[(viewportEl.scrollLeft+x)/zoom,(viewportEl.scrollTop+y)/zoom];
    const counts={bounds:0,saves:0,bp:0};
    const timing={};
    const measure=(key,fn)=>(...args)=>{
      const start=performance.now();
      const result=fn(...args);
      timing[key]=(timing[key]||0)+performance.now()-start;
      return result;
    };
    applyZoom=measure('settle',applyZoom);
    relayoutAllConnectorPoints=measure('connectors',relayoutAllConnectorPoints);
    saveLayout=measure('save',saveLayout);
    const oldBounds=getDesktopContentBounds, oldSave=saveLayout, oldBp=relayoutAllBpProcesses;
    getDesktopContentBounds=(...args)=>{counts.bounds++;return oldBounds(...args)};
    saveLayout=(...args)=>{counts.saves++;return oldSave(...args)};
    relayoutAllBpProcesses=(...args)=>{counts.bp++;return oldBp(...args)};
    const wheel = dy => viewportEl.dispatchEvent(new WheelEvent('wheel',{clientX:rect.left+x,clientY:rect.top+y,deltaY:dy,ctrlKey:true,cancelable:true,bubbles:true}));
    await frame();
    const start=performance.now();
    const durations=[], scales=[];
    for(let i=0;i<8;i++){
      const t=performance.now();
      for(let j=0;j<3;j++) wheel(i<5?-4:4);
      durations.push(performance.now()-t);
      await frame();
      scales.push(zoom);
    }
    const elapsed=performance.now()-start;
    const during={...counts};
    await new Promise(resolve => setTimeout(resolve,300));
    const seed=desktop.querySelector('[data-shape-id="seed"]');
    const box=seed.querySelector('.conn-points');
    box.style.display='block';
    const west=box.querySelector('.conn-arrow[data-anchor="w"]');
    const gap=-parseFloat(getComputedStyle(west).left)*zoom;
    box.style.display='';
    return {elapsed,timing,gap,frames:new Set(scales).size,handlers:durations.reduce((a,b)=>a+b),during,counts,zoom,
      expected:initial*Math.exp(24*WHEEL_ZOOM_SENSITIVITY),
      drift:Math.max(Math.abs(anchor[0]*zoom-x-viewportEl.scrollLeft),Math.abs(anchor[1]*zoom-y-viewportEl.scrollTop))};
  });
  console.log(metrics);
  assert.deepEqual(errors,[]);
  assert.ok(metrics.frames>=5);
  assert.ok(Math.abs(metrics.gap-22)<0.1);
  assert.equal(metrics.during.saves,0);
  assert.equal(metrics.during.bounds,0);
  assert.equal(metrics.counts.saves,1);
  assert.equal(metrics.counts.bp,0);
  assert.ok(Math.abs(metrics.zoom-metrics.expected)<1e-6);
  assert.ok(metrics.drift<=1);
  await page.waitForFunction(() => !pendingPersistTimer && !documentSaveQueue.isBusy(documentSaveKey()));
  const saved = await page.evaluate(async () => (await fetchJson('/api/docs/'+currentDocumentId)).document.layout);
  assert.ok(Math.abs(saved.sheets[0].layout.zoom-metrics.expected)<1e-6);
  await page.evaluate(() => requestDocumentViewMode());
  const view = await page.evaluate(async () => {
    const wheel = (dy,ctrlKey=true) => viewportEl.dispatchEvent(new WheelEvent('wheel',
      {clientX:480,clientY:380,deltaY:dy,ctrlKey,cancelable:true,bubbles:true}));
    const wait = () => new Promise(resolve => setTimeout(resolve,240));
    for(let i=0;i<10;i++) wheel(-80);
    await wait();
    const max=zoom;
    for(let i=0;i<10;i++) wheel(80);
    await wait();
    const min=zoom;
    const top=viewportEl.scrollTop;
    wheel(50,false);
    const scrolled=viewportEl.scrollTop>top;
    wheel(-12);
    resetZoomBtn.click();
    await wait();
    return {max,min,scrolled,reset:zoom,dirty:documentDirtyKeys.has(documentSaveKey())};
  });
  assert.deepEqual(view,{max:2,min:0.4,scrolled:true,reset:1,dirty:false});
  assert.deepEqual(errors,[]);
}).catch(e=>{console.error(e);process.exitCode=1;});
