// PLAYWRIGHT_MODULE=/path/to/playwright node tests/test_line_browser.cjs
// Uses WebKit and an isolated temporary database; never opens Chrome or user documents.
const assert = require('node:assert/strict');
require('./workspace_browser.cjs')(async ({context, base}) => {
    assert.equal((await context.request.post(base + '/auth/register', { data: { email: 'line@example.test', password: 'line-test-123' } })).ok(), true);
    const page = await context.newPage();
    page.on('dialog', dialog => dialog.accept());
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    await page.goto(base);
    await page.waitForFunction(() => typeof currentDocumentId !== 'undefined' && currentDocumentId);
    await page.evaluate(async () => { await openDocumentById(currentDocumentId); await requestDocumentEditMode(); });
    await page.waitForFunction(() => canEditCurrentDocument());
    await page.evaluate(() => {
      desktop.querySelectorAll('.shape, .sheet-window').forEach(node => node.remove());
      createShapeLine({ id: 'diagonal', left: '-500px', top: '-500px', width: '240px', angle: 45, borderWidth: 6 });
    });
    const line = page.locator('[data-shape-id="diagonal"]');
    const angle = () => line.evaluate(node => parseFloat(node.style.transform.slice(7)));
    for (const [side, dx, dy] of [['end', 40, -300], ['start', -50, 80]]) {
      if (side === 'start') {
        await page.evaluate(() => requestDocumentEditMode());
        await page.waitForFunction(() => canEditCurrentDocument());
      }
      await line.evaluate(node => selectShape(node));
      const before = await angle();
      const handle = await line.locator('.shape-line-handle.' + side).boundingBox();
      const x = handle.x + handle.width / 2, y = handle.y + handle.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + dx, y + dy, { steps: 8 });
      await page.mouse.up();
      const edited = await angle();
      assert.notEqual(edited, before);
      if (side === 'end') assert.ok(edited < 0, 'Dragging the end should reverse the slope');
      assert.equal(await page.evaluate(() => requestDocumentViewMode()), true);
      await page.reload();
      await line.waitFor({ timeout: 8000 });
      assert.equal(await angle(), edited, side + ' angle after switching to view and reloading');
    }
    assert.deepEqual(pageErrors, []);
    console.log('Line endpoint drag survives view mode and reload (WebKit)');
}).catch(error => { console.error(error); process.exitCode = 1; });
