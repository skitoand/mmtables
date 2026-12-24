// PLAYWRIGHT_MODULE=/path/to/playwright node tests/test_frames_browser.cjs
// Uses WebKit and an isolated temporary database; never opens Chrome or user documents.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fixtureCode = `
import pathlib, sys, tempfile, types
from werkzeug.serving import make_server
root = pathlib.Path.cwd()
with tempfile.TemporaryDirectory() as tmp:
    module = types.ModuleType('frames_fixture')
    module.__file__ = str(root / 'server.py')
    sys.modules[module.__name__] = module
    source = (root / 'server.py').read_text().replace('DB_PATH = os.path.join(BASE_DIR, "workspace.db")', 'DB_PATH = ' + repr(str(pathlib.Path(tmp) / 'workspace.db')))
    source = source.replace('_start_sfera_sync_delivery_worker()\\n', 'pass\\n')
    exec(compile(source, module.__file__, 'exec'), module.__dict__)
    server = make_server('127.0.0.1', 0, module.app, threaded=True)
    print(server.server_port, flush=True)
    server.serve_forever()
`;
(async () => {
  const server = spawn('python3', ['-c', fixtureCode], { cwd: path.join(__dirname, '..'), stdio: ['ignore', 'pipe', 'pipe'] });
  let errors = '';
  server.stderr.on('data', data => { errors += data; });
  let browser;
  try {
    const port = await new Promise((resolve, reject) => {
      server.stdout.once('data', data => resolve(Number(String(data).trim())));
      server.once('exit', code => reject(Error(`Fixture exited ${code}: ${errors}`)));
      setTimeout(() => reject(Error(errors || 'Fixture timeout')), 15000).unref();
    });
    browser = await playwright.webkit.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const base = `http://127.0.0.1:${port}`;
    assert.equal((await context.request.post(base + '/auth/register', { data: { email: 'frames@example.test', password: 'frames-test-123' } })).ok(), true);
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
      createShapeFrame({ id: 'test-frame', left: '250px', top: '250px', width: '400px', height: '280px' });
    });
    // The F shortcut must not swallow the first character of a selected frame name.
    await page.keyboard.type('frame title');
    assert.equal(await page.locator('.frame-name-input').inputValue(), 'frame title');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#desktop .frame-name').textContent(), 'frame title');
    await page.keyboard.type('discard');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#desktop .frame-name').textContent(), 'frame title');
    // Exercise the real format panel path and serialize/recreate exactly as document loading does.
    const result = await page.evaluate(() => {
      formatToggle.checked = true;
      syncFormatPanel();
      fpFillEnabled.checked = true; fpFill.value = '#12ab34';
      fpBorderEnabled.checked = true; fpBorder.value = '#ab1234';
      fpBorderWidth.value = '5'; fpLineStyle.value = 'dashed';
      fpRadius.value = '18'; fpOpacity.value = '65';
      fpTextColor.value = '#2345ab'; fpFontSize.value = '28';
      fpFontFamily.value = 'Georgia'; fpBold.checked = true;
      fpItalic.checked = true; fpUnderline.checked = true;
      applyFormat();
      const saved = readShapeData(selectedShape);
      selectedShape.remove();
      const loaded = createShapeFrame({ ...saved, collectChildren: false }, false);
      const loadedData = readShapeData(loaded);
      const css = getComputedStyle(loaded), textCss = getComputedStyle(loaded.querySelector('.frame-name'));
      return { saved, loadedData, border: css.borderTopStyle, fill: css.backgroundColor, font: textCss.fontFamily };
    });
    for (const field of ['frameName', 'fill', 'fillEnabled', 'border', 'borderWidth', 'borderStyle', 'radius', 'opacity', 'fontFamily', 'fontSize', 'textColor', 'bold', 'italic', 'underline']) {
      assert.deepEqual(result.loadedData[field], result.saved[field], `Reload preserves ${field}`);
    }
    assert.equal(result.border, 'dashed');
    assert.equal(result.fill, 'rgb(18, 171, 52)');
    assert.match(result.font, /Georgia/);
    assert.equal(result.saved.fontSize, 28);
    assert.equal(result.saved.bold, true);
    await page.evaluate(async () => {
      await saveLayout();
      await flushPersistDocument();
    });
    await page.waitForFunction(() => !documentSaveQueue.isBusy(documentSaveKey()));
    await page.evaluate(() => reloadCurrentDocumentFromServer({ quiet: true }));
    const persisted = await page.evaluate(() => readShapeData(desktop.querySelector('[data-shape-id="test-frame"]')));
    for (const field of ['frameName', 'fill', 'fillEnabled', 'border', 'borderWidth', 'borderStyle', 'radius', 'opacity', 'fontFamily', 'fontSize', 'textColor', 'bold', 'italic', 'underline']) {
      assert.deepEqual(persisted[field], result.saved[field], `Server save and reopen preserve ${field}`);
    }
    await page.evaluate(() => {
      const source = desktop.querySelector('[data-shape-id="test-frame"]');
      selectShape(source);
      const snapshot = snapshotStyleForSelection();
      const copy = createShapeFrame({ id: 'style-copy', left: '50px', top: '50px' }, false);
      applyStyleDataToShape(copy, snapshot.data);
      const copied = readShapeData(copy);
      if (copied.borderStyle !== 'dashed' || copied.fontSize !== 28 || !copied.italic || !copied.underline) throw Error('Copy style must include frame typography and contour');
      document.body.classList.add('dark');
      if (getComputedStyle(copy).borderTopColor !== 'rgb(171, 18, 52)') throw Error('Dark theme must preserve custom contour color');
      document.body.classList.remove('dark');
      copy.remove();
      const invisible = createShapeFrame({ opacity: 0, borderEnabled: false, fillEnabled: false }, false);
      const restored = createShapeFrame(readShapeData(invisible), false);
      if (getComputedStyle(restored).opacity !== '0' || parseInt(getComputedStyle(restored).borderTopWidth) !== 0) throw Error('Zero opacity and disabled contour must survive reload');
      invisible.remove(); restored.remove();
    });
    // Drawing starts on the body, label and selection handles of existing shapes.
    await page.evaluate(() => {
      formatToggle.checked = false; formatPanel.classList.add('hidden');
      clearSelection();
      const point = getDesktopPoint(300, 300);
      createShapeRectangle({ id: 'underlay', left: point.x + 'px', top: point.y + 'px', width: '500px', height: '400px', text: 'Underlay' });
    });
    async function dragOver(selector, tool, cancel = false) {
      const box = await page.locator(selector).first().boundingBox();
      assert.ok(box);
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      assert.ok(await page.evaluate(({x,y}) => !!document.elementFromPoint(x,y)?.closest('#desktop'), {x,y}), 'Drawing target must be on the visible canvas');
      await page.evaluate(tool => tool === 'frame' ? setFrameToolActive(true) : setShapePlaceToolActive(tool), tool);
      await page.mouse.move(x, y); await page.mouse.down();
      await page.mouse.move(x + 110, y + 85, { steps: 4 });
      if (cancel) await page.keyboard.press('Escape');
      await page.mouse.up();
    }
    const before = await page.locator('.shape').count();
    await dragOver('[data-shape-id="underlay"] .shape-text', 'frame');
    assert.equal(await page.locator('.shape').count(), before + 1);
    await dragOver('.shape-frame.selected .frame-name', { kind: 'rect', variant: 'rectangle' });
    assert.equal(await page.locator('.shape').count(), before + 2);
    await dragOver('#interactionControlsLayer .h', { kind: 'line' });
    assert.equal(await page.locator('.shape-line').count(), 1);
    await dragOver('[data-shape-id="underlay"]', 'frame', true);
    await dragOver('[data-shape-id="underlay"]', { kind: 'rect', variant: 'rectangle' }, true);
    assert.equal(await page.locator('.shape').count(), before + 3, 'Esc cancels in-progress drawing');
    const points = await page.evaluate(() => {
      clearSelection();
      desktop.querySelectorAll('.shape').forEach(node => node.remove());
      const origin = getDesktopPoint(400, 350);
      const at = (x, y) => ({ left: (origin.x + x) + 'px', top: (origin.y + y) + 'px' });
      const object = createShapeRectangle({ id: 'overlap-object', ...at(100, 90), width: '80px', height: '50px' }, false);
      const lower = createShapeFrame({ id: 'lower', ...at(60, 60), width: '300px', height: '220px', collectChildren: false }, false);
      const upper = createShapeFrame({ id: 'upper', ...at(0, 0), width: '410px', height: '300px', fillEnabled: true, collectChildren: false }, false);
      clearSelection();
      [object, lower, upper].forEach((node, i) => { node.style.zIndex = String(10 + i); });
      const point = (node, x, y) => {
        const box = node.getBoundingClientRect();
        return [box.left + box.width * x, box.top + box.height * y];
      };
      return {
        object: point(object, .5, .5), edge: point(lower, 0, .6),
        title: point(lower.querySelector('.frame-name'), .5, .5),
        blank: point(upper, .9, .88)
      };
    });
    for (const [location, expected] of [['edge', 'lower'], ['object', 'overlap-object'], ['title', 'lower'], ['blank', null]]) {
      await page.mouse.click(...points[location]);
      assert.equal(await page.evaluate(() => selectedShape?.dataset.shapeId ?? null), expected, location);
    }
    await page.mouse.dblclick(...points.title);
    assert.equal(await page.locator('[data-shape-id="lower"] .frame-name-input').count(), 1);
    const lower = page.locator('[data-shape-id="lower"]');
    const position = locator => locator.evaluate(node => [parseFloat(node.style.left), parseFloat(node.style.top)]);
    const beforeTyping = await position(lower);
    await page.keyboard.press('ArrowLeft');
    assert.deepEqual(await position(lower), beforeTyping);
    await page.keyboard.press('Enter');
    await page.evaluate(() => {
      clearSelection();
      createShapeRectangle({ id: 'key-a', left: '100px', top: '100px' }, false);
      selectShape(createShapeRectangle({ id: 'key-b', left: '350px', top: '125px' }, false));
    });
    const first = page.locator('[data-shape-id="key-a"]');
    const second = page.locator('[data-shape-id="key-b"]');
    await page.keyboard.press('ArrowRight');
    assert.deepEqual(await position(second), [351, 125]);
    assert.deepEqual(await position(first), [100, 100]);
    await page.evaluate(() => {
      clearSelection();
      toggleMultiSelection(getShapeById('key-a'));
      toggleMultiSelection(getShapeById('key-b'));
    });
    await page.keyboard.press('Shift+ArrowUp');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowDown');
    assert.deepEqual(await position(first), [99, 91]);
    assert.deepEqual(await position(second), [350, 116]);
    await page.evaluate(async () => {
      await flushPersistDocument();
    });
    await page.waitForFunction(() => !documentSaveQueue.isBusy(documentSaveKey()));
    await page.evaluate(() => reloadCurrentDocumentFromServer({ quiet: true }));
    assert.deepEqual(await position(first), [99, 91]);
    assert.deepEqual(await position(second), [350, 116]);
    await page.evaluate(async () => {
      await requestDocumentEditMode();
      selectShape(getShapeById('key-a'));
      await persistCurrentDocument();
    });
    const nextSave = page.waitForRequest(req => req.method() === 'POST' && req.url().endsWith('/api/layout'));
    await page.keyboard.press('ArrowRight');
    await page.evaluate(() => persistCurrentDocument());
    const body = (await nextSave).postDataJSON();
    assert.equal(body.layout, undefined);
    assert.deepEqual(body.changes.map(change => change.path.at(-1)), ['left']);
    assert.equal(parseFloat(body.changes[0].value), 100);
    assert.deepEqual(pageErrors, []);
    console.log('Frame typing, formatting reload, drawing over objects, and Esc: passed (WebKit)');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
