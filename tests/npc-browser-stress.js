'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\\/+/, '');
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  const ext = path.extname(file);
  res.setHeader('content-type', ext === '.html' ? 'text/html; charset=utf-8' : ext === '.js' ? 'text/javascript; charset=utf-8' : 'application/octet-stream');
  res.end(fs.readFileSync(file));
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    await page.goto('http://127.0.0.1:' + address.port, { waitUntil: 'load' });
    await page.waitForFunction(() => !!window.APEXNPCCore && !!window.APEXNPCScheduler && !!window.APEXNPCStorage);
    const result = await page.evaluate(async () => {
      const start = performance.now();
      const manager = new window.APEXNPCCore.NPCManager({ maxPopulation: 20000 });
      manager.setPopulation(20000);
      const createdMs = performance.now() - start;
      const scheduler = new window.APEXNPCScheduler.NPCScheduler(manager, {
        seed: 'apex-browser-20k',
        maxActionsPerTick: 8000,
        maxScansPerTick: 5000
      });
      for (const npc of manager.npcs.values()) npc.nextActionAt = 0;
      const first = scheduler.tick(1000000, {}, () => ({ type: 'benchmark-noop' }), () => {}, 8000);
      const second = scheduler.tick(2000000, {}, () => ({ type: 'benchmark-noop' }), () => {}, 8000);
      const storage = new window.APEXNPCStorage.NPCStorage();
      const saveStart = performance.now();
      await storage.saveState(manager.exportState());
      const saveMs = performance.now() - saveStart;
      const loadStart = performance.now();
      const restored = await storage.loadState();
      const loadMs = performance.now() - loadStart;
      const restoredManager = new window.APEXNPCCore.NPCManager({ maxPopulation: 20000 });
      restoredManager.importState(restored);
      await storage.clear();
      return {
        population: manager.list().length,
        actions: first.actions + second.actions,
        scans: first.scanned + second.scanned,
        scanBudgetRespected: first.scanned <= 5000 && second.scanned <= 5000,
        restoredPopulation: restoredManager.list().length,
        createdMs, saveMs, loadMs
      };
    });
    assert.equal(result.population, 20000);
    assert.equal(result.restoredPopulation, 20000);
    assert.equal(result.actions, 10000);
    assert.equal(result.scans, 10000);
    assert.equal(result.scanBudgetRespected, true);
    assert.deepEqual(pageErrors, []);
    console.log('Browser NPC stress test passed:', JSON.stringify(result));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
  server.close();
});
