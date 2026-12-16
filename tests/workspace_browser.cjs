const { spawn } = require('node:child_process');
const path = require('node:path');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fixtureCode = `
import pathlib, sys, tempfile, types
from werkzeug.serving import make_server
root = pathlib.Path.cwd()
with tempfile.TemporaryDirectory() as tmp:
    module = types.ModuleType('workspace_fixture')
    module.__file__ = str(root / 'server.py')
    sys.modules[module.__name__] = module
    source = (root / 'server.py').read_text().replace('DB_PATH = os.path.join(BASE_DIR, "workspace.db")', 'DB_PATH = ' + repr(str(pathlib.Path(tmp) / 'workspace.db')))
    source = source.replace('_start_sfera_sync_delivery_worker()\\n', 'pass\\n')
    exec(compile(source, module.__file__, 'exec'), module.__dict__)
    server = make_server('127.0.0.1', 0, module.app, threaded=True)
    print(server.server_port, flush=True)
    server.serve_forever()
`;
module.exports = async function withWorkspace(run) {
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
    const engine = process.env.TEST_ENGINE === "firefox" ? playwright.firefox : playwright.webkit;
    browser = await engine.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const base = `http://127.0.0.1:${port}`;
    await run({browser, context, base});
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
};
