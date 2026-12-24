const assert = require('node:assert/strict');
require('./workspace_browser.cjs')(async ({context, base}) => {
  await context.request.post(base+'/auth/register', {data:{email:'insert@example.test', password:'insert-test-123'}});
  const page = await context.newPage();
  await page.goto(base);
  await page.waitForFunction(() => typeof currentDocumentId !== 'undefined' && currentDocumentId);
  await page.evaluate(async () => {
    await openDocumentById(currentDocumentId);
    await requestDocumentEditMode();
    zoom=2; applyZoom();
    viewportEl.scrollLeft=1500; viewportEl.scrollTop=800;
    lastDesktopPointer={x:-100000,y:-100000};
    const dt=new DataTransfer();
    dt.setData('text/plain',serializeShapeClipboardPayload({shapes:[
      {type:'shape-rect',left:'-5300px',top:'-7700px',width:'90px',height:'45px'}
    ]}));
    desktop.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));
  });
  const box=await page.locator('.shape.selected').last().boundingBox();
  assert.ok(box && box.x>=0 && box.y>=0 && box.x+box.width<=1440 && box.y+box.height<=1000);
  await page.evaluate(() => {
    const canvas=document.createElement('canvas');
    const data=atob(canvas.toDataURL().split(',')[1]);
    const file=new File([Uint8Array.from(data,c=>c.charCodeAt(0))],'local.png',{type:'image/png'});
    const dt=new DataTransfer();
    dt.items.add(file);
    desktop.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,clientX:340,clientY:460,dataTransfer:dt}));
  });
  const image=page.locator('.shape-image').last();
  await image.waitFor();
  const r=await image.boundingBox();
  assert.ok(Math.abs(r.x+r.width/2-340)<4 && Math.abs(r.y+r.height/2-460)<4,JSON.stringify(r));
  await page.evaluate(async()=>{await persistCurrentDocument(); await reloadCurrentDocumentFromServer({quiet:true});});
  await image.waitFor();
  const images=page.locator('.shape-image');
  const initial=await images.count();
  for (const modifier of ['metaKey','ctrlKey',null]) {
    const handled=await page.evaluate(modifier=>{
      if(modifier) {
        const key=new KeyboardEvent('keydown',{key:'v',[modifier]:true,bubbles:true,cancelable:true});
        if(!desktop.dispatchEvent(key)) throw Error('Shortcut canceled before native paste');
      }
      const dt=new DataTransfer();
      const png=document.createElement('canvas').toDataURL().split(',')[1];
      dt.items.add(new File([Uint8Array.from(atob(png),c=>c.charCodeAt(0))],'copied.png',{type:'image/png'}));
      // A browser can offer HTML and pixels for the same copied image.
      dt.setData('text/html','<img alt="copied image">');
      return !desktop.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:dt}));
    },modifier);
    assert.ok(handled);
    await page.waitForFunction(count=>document.querySelectorAll('.shape-image').length===count,
      initial+['metaKey','ctrlKey',null].indexOf(modifier)+1);
  }
  await page.evaluate(async()=>{await persistCurrentDocument(); await reloadCurrentDocumentFromServer({quiet:true});});
  assert.equal(await images.count(),initial+3);
  console.log('Paste at 200% with negative source coordinates and stale pointer, image drop position and persistence passed.');
}).catch(e=>{console.error(e);process.exitCode=1;});
