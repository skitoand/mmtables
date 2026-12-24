const assert = require('node:assert/strict');
require('./workspace_browser.cjs')(async ({context, base}) => {
  await context.request.post(base+'/auth/register', {data:{email:'route@example.test', password:'route-test-123'}});
  const page = await context.newPage();
  await page.goto(base);
  await page.waitForFunction(() => typeof currentDocumentId !== 'undefined' && currentDocumentId);
  await page.evaluate(async () => {
    await openDocumentById(currentDocumentId);
    await requestDocumentEditMode();
    zoom=1.51; applyZoom();
    const p=getDesktopPoint(490,340);
    for(const [id,dy] of [['source',0],['target',210]]) {
      createShapeRectangle({id,left:p.x+'px', top:(p.y+dy)+'px',width:'100px',height:'45px'},false);
    }
    const conn={id:'edit-test',from:{nodeId:'source',anchor:'edge',rx:0,ry:.4},
      to:{nodeId:'target',anchor:'edge',rx:0,ry:.4},routeStyle:'orthogonal-horizontal',gapStart:5,gapEnd:5,
      routePoints:[{x:p.x-12,y:p.y+12},{x:p.x-22,y:p.y+30},{x:p.x-10,y:p.y+70}]};
    connectors.push(conn);
    formatToggle.checked=true;
    formatPanel.classList.remove('is-collapsed');
    selectConnector(conn.id); renderConnectors();
  });
  const preview=page.locator('#fpConnRouteStyle .fp-arrow-select-preview path');
  assert.equal(await preview.isVisible(),true);
  assert.notEqual(await preview.evaluate(el=>getComputedStyle(el).stroke),'none');
  const geometry=()=>page.evaluate(()=>{
    const c=connectors.find(c=>c.id==='edit-test');
    return getConnectorPathState(c).points;
  });
  const original=await geometry();
  assert.equal(original.length,4);
  async function drag(index, fraction, dx, dy) {
    const pt=await page.evaluate(([i,k])=>{
      const c=connectors.find(c=>c.id==='edit-test'), points=getConnectorPathState(c).points;
      const a=points[i], b=points[i+1];
      return desktopPointToClient(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k);
    },[index,fraction]);
    await page.mouse.move(pt.x,pt.y); await page.mouse.down();
    await page.mouse.move(pt.x+dx,pt.y+dy,{steps:10}); await page.mouse.up();
    const points=await geometry();
    assert.deepEqual(points[0],original[0]); assert.deepEqual(points.at(-1),original.at(-1));
    for(let i=1;i<points.length;i++)assert.ok(points[i].x===points[i-1].x||points[i].y===points[i-1].y);
    return points;
  }
  const moved=await drag(1,.5,-90,0);
  assert.ok(Math.abs((moved[1].x-original[1].x)*1.51+90)<2);
  const adjusted=await drag(0,.35,0,45);
  assert.ok(adjusted.some((p,i)=>i && p.y===adjusted[i-1].y && Math.abs((p.y-original[0].y)*1.51-45)<2));
  await page.evaluate(async()=>{await persistCurrentDocument(); await reloadCurrentDocumentFromServer({quiet:true});});
  assert.deepEqual(await geometry(),adjusted);
  // Reproduce the two adjacent horizontal runs on the reported 200% canvas.
  const staircase = await page.evaluate(() => {
    zoom=2; applyZoom();
    const p=getDesktopPoint(420,420);
    for(const [id,x,y] of [['upper',p.x,p.y],['lower',p.x-95,p.y+150]]) {
      createShapeRectangle({id,left:x+'px',top:y+'px',width:'65px',height:'25px'},false);
    }
    const conn={id:'staircase',from:{nodeId:'upper',anchor:'e'},to:{nodeId:'lower',anchor:'n'},
      routeStyle:'orthogonal-horizontal',gapStart:5,gapEnd:5};
    connectors.push(conn);
    const {p1,p2}=getConnectorPathState(conn);
    conn.routePoints=[{x:p1.x+24,y:p1.y},{x:p1.x+24,y:p1.y+45},{x:p1.x-25,y:p1.y+45},
      {x:p1.x-25,y:p1.y+95},{x:p2.x,y:p1.y+95}];
    selectConnector(conn.id); renderConnectors();
    return getConnectorPathState(conn).points;
  });
  const stairs=()=>page.evaluate(()=>getConnectorPathState(connectors.find(c=>c.id==='staircase')).points);
  async function moveHandle(index,dx,dy) {
    const rect=await page.locator('.segment[data-segment-index="'+index+'"]').boundingBox();
    const x=rect.x+rect.width/2, y=rect.y+rect.height/2;
    await page.mouse.move(x,y); await page.mouse.down();
    await page.mouse.move(x+dx,y+dy,{steps:10}); await page.mouse.up();
  }
  for(const [index,dx] of [[1,-20],[3,30],[3,-12]]) {
    const before=await stairs();
    await moveHandle(index,dx,0);
    const after=await stairs();
    assert.equal(after.length,before.length);
    assert.ok(Math.abs((after[index].x-before[index].x)*2-dx)<2);
  }
  const before=await stairs();
  await moveHandle(4,0,(before[2].y-before[4].y)*2+1);
  const merged=await stairs();
  assert.deepEqual(merged,[staircase[0],before[1],before[2],{x:before[5].x,y:before[2].y},staircase.at(-1)]);
  await page.evaluate(async()=>{await persistCurrentDocument(); await reloadCurrentDocumentFromServer({quiet:true});});
  assert.deepEqual(await stairs(),merged);
  await page.evaluate(() => {
    const p=getDesktopPoint(330,330);
    for(const [id,x,y] of [['above',0,0],['below',4,130]]) {
      const node=createShapeRectangle({id,left:Math.round(p.x+x)+'px',top:Math.round(p.y+y)+'px',width:'90px',height:'45px'},false);
      if(id==='below') selectShape(node);
    }
    connectors.push({id:'facing',from:{nodeId:'above',anchor:'s'},to:{nodeId:'below',anchor:'n'},
      routeStyle:'orthogonal-horizontal',gapStart:5,gapEnd:5});
    renderConnectors();
  });
  const facing=()=>page.evaluate(()=>getConnectorPathState(connectors.find(c=>c.id==='facing')).points);
  for(const delta of [4,3,2,1,0,-1,-2]) {
    const pts=await facing();
    assert.equal(pts.at(-1).x-pts[0].x,delta>3?delta:0);
    assert.equal(pts.length,delta<=3?2:4);
    if(delta!==-2) await page.keyboard.press('ArrowLeft');
  }
  await page.keyboard.press('ArrowRight');
  await page.evaluate(async()=>{await persistCurrentDocument(); await reloadCurrentDocumentFromServer({quiet:true});});
  assert.equal((await facing()).length,2);
  console.log('Route preview, stale bends, attached segment drag on both axes at 151%, save and reopen passed.');
}).catch(error=>{console.error(error);process.exitCode=1;});
