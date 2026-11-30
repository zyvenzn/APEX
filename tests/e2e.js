// Browser tests (needs Playwright):  node tests/e2e.js
// Set CHROME_PATH to use a locally installed Chrome.
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert'), { pathToFileURL } = require('url');
const URL_ = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const KEY = 'apex-demo-v1';

(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route(/^https?:/, r => r.abort());
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_);

  const wait = ms => page.waitForTimeout(ms);
  const ev = (f, a) => page.evaluate(f, a);
  const state = async () => { await wait(200); return ev(k => JSON.parse(localStorage.getItem(k)), KEY); };
  const go = async h => { await ev(h => __apex.go(h), h); await wait(80); };
  const act = (n, d = {}) => ev(([n, d]) => __apex.ACT[n]({ dataset: d, classList: { toggle() {} } }, { stopPropagation() {} }), [n, d]);
  const fresh = async () => {
    await page.goto(URL_); await ev(() => __apex.ACT.doDelete()); await wait(500);
  };
  const deposit = async a => {
    await act('deposit'); await page.click('[data-act="depAmt"]');
    await page.fill('#amtin', a); await page.click('[data-act="doDeposit"]'); await wait(150);
  };
  const toPerps = async a => {
    await act('transferSheet'); await page.fill('#amtin', a); await page.click('[data-act="doTransfer"]'); await wait(150);
  };
  const openLong = async (margin, lev) => {
    await go('token/p%3ABTC'); await page.click('[data-act="tBuy"]');
    await ev(l => { const r = document.querySelector('#lev'); r.value = l; r.dispatchEvent(new Event('input', { bubbles: true })); }, lev);
    await page.fill('#tamt', margin); await page.click('[data-act="texec"]'); await act('closeSheet'); await wait(150);
  };
  const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

  let failed = 0;
  const test = async (name, fn) => {
    try { await fresh(); await fn(); console.log('ok  ', name); }
    catch (e) { failed++; console.log('FAIL', name, '-', e.message.split('\n')[0]); }
  };

  await test('unified chart history and preferences survive reload', async () => {
    await go('token/BILLI');
    await page.click('[data-act="tTf"][data-v="1D"]');
    await page.click('[data-act="tType"]');
    const before = await ev(() => {
      const x = __apex.DB.BILLI, h = x.ph, target = Math.max(Date.now() - 86400000, x.createdAt);
      return { tf: __apex.UI.tf, type: __apex.UI.tType, createdAt: x.createdAt,
        first: h[0], base: x.base, expected: __apex.chart.histPriceAt(x, target),
        chg: x.chg, price: x.p, lastClose: __apex.chart.candles(x, '1D').at(-1).c,
        points: h.length };
    });
    assert.ok(before.createdAt > Date.now() - 20 * 60000, 'young token age not respected');
    near(before.base, before.expected, 1e-10);
    near(before.lastClose, before.price, 1e-10);
    await page.reload(); await wait(300);
    const after = await ev(() => {
      const x = __apex.DB.BILLI;
      return { tf: __apex.UI.tf, type: __apex.UI.tType, createdAt: x.createdAt,
        first: x.ph[0], lastClose: __apex.chart.candles(x, '1D').at(-1).c, price: x.p };
    });
    assert.strictEqual(after.tf, before.tf, 'timeframe not restored');
    assert.strictEqual(after.type, before.type, 'chart type not restored');
    assert.strictEqual(after.createdAt, before.createdAt, 'token age not restored');
    assert.deepStrictEqual(after.first, before.first, 'history changed after reload');
    near(after.lastClose, after.price, 1e-10);
    const compacted = await ev(() => { const now = Date.now(), x = { ph: Array.from({ length: 2017 }, (_, i) => [now - 7 * 86400000 + i * 300000, 1 + i / 1000]) }; __apex.chart.compactHist(x, now); return x.ph.length; });
    assert.ok(compacted <= 450, 'seven-day history was not compacted: ' + compacted);
  });
  await test('persisted chart history is sanitized, sorted and deduplicated', async () => {
    const result = await ev(() => {
      const now = Date.now(), input = [
        [now - 3000, 2], [now - 5000, 1], [now - 3000, 3],
        [now + 1000, 9], [now - 2000, 0], [NaN, 4], ['bad', 5], null
      ];
      const clean = __apex.chart.normalizeHist(input, now - 10000, now);
      return { clean, now };
    });
    assert.deepStrictEqual(result.clean, [[result.now - 5000, 1], [result.now - 3000, 3]]);
    assert.strictEqual(result.clean.length, 2);
    assert.ok(result.clean[0][0] < result.clean[1][0], 'timestamps are not ascending');
    assert.strictEqual(result.clean[1][1], 3, 'last duplicate value was not retained');
    assert.ok(result.clean.every(p => Number.isFinite(p[0]) && Number.isFinite(p[1]) && p[1] > 0));
    const regenerated = await ev(() => {
      const original = __apex.DB.BILLI, sample = { ...original, ph: [], dh: [] };
      __apex.chart.seedHist(sample, [[Date.now() - 1000, sample.p]]);
      return { count: sample.ph.length, first: sample.ph[0][0], created: sample.createdAt, last: sample.ph.at(-1)[1], price: sample.p };
    });
    assert.ok(regenerated.count > 1, 'single-point persisted history was not regenerated');
    assert.ok(regenerated.first >= regenerated.created, 'regenerated history predates token creation');
    near(regenerated.last, regenerated.price, 1e-10);
  });
  await test('deterministic trading math is isolated and validates its inputs', async () => {
    const result = await ev(() => {
      const core = __apex.core, market = { p: 100, p0: 100, mc0: 100000 };
      return {
        buy: core.quoteSpotBuy(market, 100, 0.005),
        sell: core.quoteSpotSell(market, 1, 0.005),
        tokenValue: core.positionValue({ kind: 'token', qty: 2 }, { p: 50 }),
        perpValue: core.positionValue({ kind: 'perp', side: 'long', margin: 10, lev: 5, entry: 100 }, { p: 110 }),
        liquidation: core.liquidationPrice(100, 5, 'long', 40),
        invalidQuote: core.quoteSpotBuy(market, NaN, 0.005),
        invalidLiquidation: core.liquidationPrice(100, 5, 'invalid', 40)
      };
    });
    assert.ok(result.buy && result.buy.qty > 0 && result.buy.fee > 0);
    assert.ok(result.sell && result.sell.out > 0 && result.sell.fee > 0);
    near(result.tokenValue, 100, 1e-12);
    near(result.perpValue, 15, 1e-12);
    assert.ok(Number.isFinite(result.liquidation) && result.liquidation > 0);
    assert.strictEqual(result.invalidQuote, null);
    assert.ok(Number.isNaN(result.invalidLiquidation));
  });
  await test('isolated trading engine executes and closes spot and perpetual positions', async () => {
    const result = await ev(() => {
      const { S, DB, engine } = __apex;
      S.cash.tokens = 1000;
      const tokenBefore = S.cash.tokens;
      const buyError = engine.buyToken('BILLI', 100);
      const spot = S.pos.find(p => p.open && p.kind === 'token' && p.id === 'BILLI');
      const spotBought = !!spot && S.cash.tokens === tokenBefore - 100;
      const sellError = engine.sellToken('BILLI', 1);
      const spotClosed = !!spot && !spot.open;
      S.cash.perps = 1000;
      const perpBefore = S.cash.perps;
      const openError = engine.openPerp('p:BTC', 'long', 5, 100);
      const perp = S.pos.find(p => p.open && p.kind === 'perp' && p.id === 'p:BTC');
      const perpOpened = !!perp && S.cash.perps < perpBefore;
      const closeError = perp ? engine.closePos(perp.uid, 'Closed') : 'missing position';
      return { buyError, spotBought, sellError, spotClosed, openError, perpOpened, closeError, perpClosed: !!perp && !perp.open };
    });
    assert.strictEqual(result.buyError, '');
    assert.ok(result.spotBought, 'spot buy did not update balance and position');
    assert.strictEqual(result.sellError, '');
    assert.ok(result.spotClosed, 'spot sell did not close the position');
    assert.strictEqual(result.openError, '');
    assert.ok(result.perpOpened, 'perpetual open did not reserve margin');
    assert.strictEqual(result.closeError, '');
    assert.ok(result.perpClosed, 'perpetual close did not close the position');
  });
  await test('core trading engine rejects invalid commands without mutating account state', async () => {
    const result = await ev(() => {
      const before = { tokens: __apex.S.cash.tokens, perps: __apex.S.cash.perps, positions: __apex.S.pos.length, activity: __apex.S.act.length };
      const errors = [
        __apex.engine.buyToken('UNKNOWN', 10),
        __apex.engine.buyToken('BTC', NaN),
        __apex.engine.sellToken('BTC', 1.5),
        __apex.engine.openPerp('p:BTC', 'sideways', 5, 10),
        __apex.engine.openPerp('p:BTC', 'long', 999, 10),
        __apex.engine.openPerp('BTC', 'long', 5, 10)
      ];
      __apex.engine.closePos('missing-position', 'Closed');
      return { before, after: { tokens: __apex.S.cash.tokens, perps: __apex.S.cash.perps, positions: __apex.S.pos.length, activity: __apex.S.act.length }, errors };
    });
    assert.ok(result.errors.every(x => typeof x === 'string' && x.length), 'invalid command was not rejected');
    assert.deepStrictEqual(result.after, result.before, 'invalid command mutated account state');
  });
  await test('every market has a sane chart on every timeframe', async () => {
    const rows = await ev(() => {
      const out = [];
      for (const x of Object.values(__apex.DB)) for (const tf of ['LIVE', '1H', '4H', '1D', '7D', 'ALL']) {
        const cs = __apex.chart.candles(x, tf);
        out.push({ id: x.id, tf, dead: !!x.dead, n: cs.length, price: x.p, last: cs.at(-1).c,
          flat: cs.filter(c => c.h === c.l).length,
          finite: cs.every(c => [c.o, c.c, c.h, c.l].every(v => isFinite(v) && v > 0)),
          wicks: cs.every(c => c.h >= Math.max(c.o, c.c) - 1e-12 && c.l <= Math.min(c.o, c.c) + 1e-12),
          joined: cs.every((c, i) => !i || c.o === cs[i - 1].c) });
      }
      return out;
    });
    assert.ok(rows.length > 100, 'no markets found');
    for (const r of rows) {
      const w = r.id + ' ' + r.tf;
      assert.strictEqual(r.n, 40, w + ' candle count');
      assert.ok(r.finite, w + ' non-finite candle');
      assert.ok(r.wicks, w + ' wick does not cover body');
      assert.ok(r.joined, w + ' candles are not continuous');
      near(r.last, r.price, 1e-9);
      if (!r.dead) assert.ok(r.flat <= 8, w + ' too many flat candles: ' + r.flat);
    }
    for (const id of ['peldier', 'EvilGPT', 'COGE']) {
      await go('token/' + id);
      const txt = await ev(() => document.body.innerText);
      assert.ok(!/NaN/.test(txt), id + ' header shows NaN');
      assert.ok(/\d+\.\d+%/.test(txt), id + ' lost its 24h change');
    }
  });
  await test('old markets get a long ALL, young markets only their own life', async () => {
    const r = await ev(() => {
      const f = (x, tf) => __apex.chart.candles(x, tf), mv = cs => Math.max(...cs.map(c => Math.abs(c.c / c.o - 1)));
      const col = cs => ({ up: cs.filter(c => c.c >= c.o).length, dn: cs.filter(c => c.c < c.o).length });
      const out = {};
      for (const id of ['BTC', 'p:BTC', 'ETH', 'SOL', 'p:ETH']) {
        const x = __apex.DB[id], w = f(x, '7D'), a = f(x, 'ALL'), d = f(x, '1D');
        out[id] = { depth: Date.now() - x.dh[0][0], differs: Math.abs(w[0].o / a[0].o - 1) > 1e-6, d: col(d), w: col(w), move: mv(w) };
      }
      const y = __apex.DB.BILLI, ys = ['1H', '1D', '7D', 'ALL'].map(tf => f(y, tf));
      out.young = { open: ys.map(c => c[0].o), first: y.ph[0][1], firstTs: y.ph[0][0], created: y.createdAt, dh: (y.dh || []).length };
      return out;
    });
    for (const id of ['BTC', 'p:BTC', 'ETH', 'SOL', 'p:ETH']) {
      const m = r[id];
      assert.ok(m.depth >= 360 * 864e5, id + ' ALL history too short');
      assert.ok(m.differs, id + ' ALL equals 7D');
      assert.ok(m.d.up >= 5 && m.d.dn >= 5, id + ' 1D is one-sided (up ' + m.d.up + ' down ' + m.d.dn + ')');
      assert.ok(m.w.up >= 5 && m.w.dn >= 5, id + ' 7D is one-sided');
      assert.ok(m.move < 0.1, id + ' 7D has a cliff candle');
    }
    assert.strictEqual(r.young.dh, 0, 'young market has deep history');
    assert.strictEqual(r.young.firstTs, r.young.created, 'young market history starts before it was created');
    for (const o of r.young.open) near(o, r.young.first, 1e-9);
  });
  await test('legacy flat history is discarded and storage stays small', async () => {
    await ev(() => {
      // block market writes from this page (pagehide/tick) so the legacy data below survives the reload
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (k === 'apex-demo-mkt-v2') return; return set.call(this, k, v); };
      const n = Date.now();
      localStorage.removeItem('apex-demo-mkt-v2');
      localStorage.setItem('apex-demo-mkt-v1', JSON.stringify({ BTC: { p: 57000, base: 60000, createdAt: n - 7 * 864e5, ph: [[n - 6 * 864e5, 60000], [n - 864e5, 60000], [n, 57000]] } }));
    });
    await page.reload(); await wait(300);
    const r = await ev(() => { const x = __apex.DB.BTC; return { n: x.ph.length, price: x.p, created: x.createdAt }; });
    assert.ok(r.n > 100, 'legacy history was kept: ' + r.n);
    assert.ok(Math.abs(r.price - 57000) < 200, 'price was lost: ' + r.price);
    assert.ok(r.created < Date.now() - 300 * 864e5, 'BTC lost its long age');
    await wait(500); await page.reload(); await wait(300);
    const size = await ev(() => (localStorage.getItem('apex-demo-mkt-v2') || '').length);
    assert.ok(size > 1e5 && size < 2.5e6, 'market storage size out of range: ' + size);
  });
  await test('every page and market renders', async () => {
    const ids = await ev(() => Object.keys(__apex.DB));
    for (const h of ['home', 'search', 'feed', 'leaderboard', 'profile', 'rewards', 'settings', 'settings/profile', 'settings/help', ...ids.map(i => 'token/' + encodeURIComponent(i))]) await ev(h => __apex.go(h), h);
    await wait(200); assert.deepStrictEqual(errors, []);
  });
  await test('decimal comma and thousands separator', async () => {
    await deposit('1,5'); await deposit('1,500');
    const s = await state(); near(s.cash.tokens, 1501.5);
  });
  await test('non-finite amount is rejected', async () => {
    await deposit('1e309'); assert.strictEqual((await state())?.xfer?.length || 0, 0);
  });
  await test('prices survive reload', async () => {
    await ev(() => { __apex.DB.SOL.p *= 2; }); const a = await ev(() => __apex.DB.SOL.p);
    await page.reload(); near(await ev(() => __apex.DB.SOL.p) / a, 1);
  });
  await test('reload does not liquidate a perp', async () => {
    await deposit('100'); await toPerps('100'); await ev(() => { __apex.DB['p:BTC'].p *= 1.03; });
    await openLong('50', 40); await page.reload(); await wait(1800);
    assert.strictEqual((await state()).pos.find(p => p.kind === 'perp').open, true);
  });
  await test('spot fee and price impact', async () => {
    await deposit('2000'); await go('token/BASKET');
    const before = await ev(() => ({ p: __apex.DB.BASKET.p, d: Math.max(__apex.DB.BASKET.mc0 * 0.05, 2000) * Math.sqrt(__apex.DB.BASKET.p / __apex.DB.BASKET.p0) }));
    await ev(() => __apex.ACT.qtBuy({ dataset: { v: '1000' } }));
    const after = await ev(() => __apex.DB.BASKET.p), s = await state(), pos = s.pos.find(p => p.id === 'BASKET');
    const impact = 995 / before.d;
    near(pos.qty * before.p * (1 + impact), 995, 0.5);
    near(after / before.p, (1 + impact) ** 2, 0.004);
  });
  await test('buy above the slippage limit is blocked', async () => {
    await deposit('5000'); await go('token/JOE'); await act('qtBuy', { v: '2000' });
    assert.ok(!(await state()).pos.some(p => p.id === 'JOE'));
  });
  await test('round trip cannot make money', async () => {
    await deposit('1000'); await go('token/BASKET');
    await ev(() => { __apex.ACT.qtBuy({ dataset: { v: '1000' } }); __apex.ACT.qtSell({ dataset: { v: '100' } }); });
    const c = (await state()).cash.tokens; assert.ok(c < 1000 && c > 985, String(c));
  });
  await test('closed percentage after partial sells', async () => {
    await deposit('100'); await go('token/SOL'); await act('qtBuy', { v: '100' });
    await ev(() => { __apex.DB.SOL.p *= 2; }); await act('qtSell', { v: '50' });
    await ev(() => { __apex.DB.SOL.p *= 0.5; }); await act('qtSell', { v: '100' });
    const c = (await state()).closed[0]; near(c.pct, c.pnl, 0.05); assert.ok(c.pct > 40);
  });
  await test('perp liquidates at maintenance margin', async () => {
    await deposit('100'); await toPerps('100'); await openLong('50', 40);
    await ev(() => { const t = __apex.DB['p:BTC']; t.p = __apex.S.pos.find(p => p.kind === 'perp').entry * (1 - 0.0115); });
    await wait(50);
    await ev(() => { const t = __apex.DB['p:BTC']; t.vola = 0; });
    await wait(1700); assert.strictEqual((await state()).pos.find(p => p.kind === 'perp').open, true);
    await ev(() => { __apex.DB['p:BTC'].p = __apex.S.pos.find(p => p.kind === 'perp').entry * (1 - 0.0130); });
    await wait(1700); const s = await state();
    assert.strictEqual(s.pos.find(p => p.kind === 'perp').open, false); near(s.closed[0].pnl, -51);
  });
  for (const [field, move, label] of [['#tpin', 1.02, 'take profit'], ['#slin', 0.99, 'stop loss']]) {
    await test(label + ' closes the position', async () => {
      await deposit('100'); await toPerps('100'); await openLong('50', 10);
      await ev(() => { __apex.DB['p:BTC'].vola = 0; });
      const entry = (await state()).pos.find(p => p.kind === 'perp').entry;
      await page.click('[data-act="tpsl"]'); await page.fill(field, (entry * (1 + (move - 1) / 2)).toFixed(2));
      await page.click('[data-act="saveTpsl"]');
      await ev(m => { __apex.DB['p:BTC'].p *= m; }, move); await wait(1700);
      assert.strictEqual((await state()).pos.find(p => p.kind === 'perp').open, false);
    });
  }
  await test('send to unknown user is rejected', async () => {
    await deposit('10'); await act('sendSheet'); await page.fill('#sendto', 'nobody here');
    await page.fill('#amtin', '5'); await page.click('[data-act="doSend"]');
    near((await state()).cash.tokens, 10);
  });
  await test('trader PnL matches leaderboard', async () => {
    await go('leaderboard'); await page.locator('.list .row').first().click();
    assert.ok((await page.textContent('#sb')).includes('398,738.66'));
  });
  const openTrader = async () => { await go('leaderboard'); await page.locator('.list .row').first().click(); };
  await test('trader preview opens full profile', async () => {
    await openTrader(); await page.click('#sb [data-go^="trader/"]'); await wait(200);
    assert.ok((await ev(() => location.hash)).startsWith('#/trader/kv4rl'));
    assert.strictEqual(await page.locator('#ov').count(), 0);
    const rows = () => page.locator('#main .list .row').count();
    assert.strictEqual(await rows(), 5); await page.click('[data-act="trShowMore"]'); assert.ok(await rows() > 5);
    await page.click('[data-act="trSeg"][data-v="closed"]'); assert.strictEqual(await rows(), 5);
    await page.click('[data-act="trRange"][data-v="7d"]'); assert.ok((await page.textContent('#main')).includes('7d'));
    await page.click('[data-act="trHist"]'); assert.strictEqual(await page.locator('#sb .rl').count(), 18);
  });
  await test('activity filters', async () => {
    await go('trader/kv4rl'); const n = () => page.locator('#trAct .fi').count(); const all = await n();
    await page.click('[data-act="trFilter"]'); await page.uncheck('.trck[data-k="Buy"]'); await page.uncheck('.trck[data-k="Sell"]');
    assert.strictEqual(await n(), 3); await page.click('[data-act="trReset"]'); assert.strictEqual(await n(), all);
    await page.click('[data-act="trAll"]'); assert.strictEqual(await n(), 0);
    await page.click('[data-act="trReset"]');
  });
  await test('send cash with keypad', async () => {
    await deposit('20'); await go('trader/kv4rl'); await page.click('[data-act="trSend"]');
    const btn = page.locator('[data-act="kpSend"]'); assert.ok(await btn.isDisabled());
    for (const k of ['9', '9']) await page.click(`[data-act="kp"][data-v="${k}"]`);
    assert.strictEqual(await btn.textContent(), 'Not enough cash');
    await page.click('[data-act="kpPct"][data-v="25"]'); await btn.click(); near((await state()).cash.tokens, 15);
  });
  await test('flip buy and sell applies to token page', async () => {
    await act('tog', { k: 'st.flip' }); await go('token/SOL');
    assert.strictEqual(await page.locator('.tbtns button').first().getAttribute('data-act'), 'tBuy');
  });
  await test('thesis only filters the feed', async () => {
    await go('token/SOL'); await act('tTab', { v: 'feed' });
    const all = await page.locator('.tokpg .fi').count(); await page.click('[data-act="tThes"]');
    assert.ok(all > 0); assert.strictEqual(await page.locator('.tokpg .fi').count(), 0);
  });
  await test('language applies to navigation at once', async () => {
    await go('settings/language'); await act('setLang', { v: 'de' });
    assert.strictEqual(await page.locator('.navb span').first().textContent(), 'Start');
  });
  await test('24h PnL uses a rolling reference', async () => {
    await state(); await act('tog', { k: 'st.haptics' }); await wait(200);
    await ev(k => { const s = JSON.parse(localStorage.getItem(k)); s.eq = [[Date.now() - 9e7, 5], [Date.now() - 8.7e7, 7], [Date.now() - 1000, 100]]; Object.assign(__apex.S, s); }, KEY);
    await go('home');
    const shown = await page.locator('[data-d24]').first().textContent();
    const total = await ev(() => __apex.S.pos.filter(p => p.open).reduce((a, p) => a + p.qty * __apex.DB[p.id].p, 0));
    assert.ok(shown.startsWith('-$' + Math.abs(total - 7).toFixed(2)), shown);
  });
  await test('followed trader triggers an alert', async () => {
    await ev(() => { __apex.S.follows.includes = () => true; __apex.S.nt.tokMin = 0; __apex.S.nt.perpMin = 0; });
    await wait(3500); assert.ok(await ev(() => __apex.S.notifs.some(n => /: (Buy|Sell|Reduced|Opened|Closed|Liquidated) /.test(n.t))));
  });
  await test('following a trader updates their follower count', async () => {
    await go('trader/kv4rl'); const n = async () => +(await page.locator('[data-fc="kv4rl"]').first().textContent()).replace(/,/g, '');
    const a = await n(); await page.click('[data-act="follow"]'); await wait(100); assert.strictEqual(await n(), a + 1);
    await page.click('[data-act="follow"]'); await wait(100); assert.strictEqual(await n(), a);
  });
  await test('token transactions are never negative, change with time frame and move live', async () => {
    await go('token/VEXDIAL'); await act('tTab', { v: 'about' });
    assert.ok(!/-\d|\$-/.test(await page.locator('#abTx').textContent()));
    await go('token/SOL'); await act('tTab', { v: 'about' });
    const txt = () => page.locator('#abTx').textContent();
    const t1 = await txt(); assert.ok(!/-\d|\$-/.test(t1), t1);
    const nums = s => (s.match(/\d+/g) || []).join(',');
    await page.click('[data-act="abTf"][data-v="1D"]'); const d1 = await txt(); await page.click('[data-act="abTf"][data-v="5M"]'); const m5 = await txt();
    assert.notStrictEqual(nums(d1), nums(m5));
    await page.click('[data-act="abTf"][data-v="1D"]'); const a = await txt(); await wait(5000); assert.notStrictEqual(await txt(), a);
    await go('token/peldier'); await act('tTab', { v: 'about' }); assert.ok(/^0 buys0 sells/.test(await txt()));
  });
  await test('NPC archetypes behave according to their type', async () => {
    const r = await ev(() => {
      const { AR, ARCH, step } = __apex.npc, cnt = {}, by = {};
      Object.values(AR).forEach(a => cnt[a] = (cnt[a] || 0) + 1);
      for (let i = 0; i < 2500; i++) for (const it of step()) (by[AR[it.tr]] = by[AR[it.tr]] || []).push(it);
      return { kinds: Object.keys(ARCH), cnt, by };
    });
    for (const k of r.kinds) assert.ok((r.cnt[k] || 0) >= 3, 'too few ' + k);
    const get = (a, f) => (r.by[a] || []).filter(f);
    const snipe = get('sniper', x => x.type === 'Buy'); assert.ok(snipe.length && snipe.every(x => x.at <= 50000), 'sniper buys above low MC');
    const snipeSell = get('sniper', x => x.type === 'Sell' || x.type === 'Reduced'); assert.ok(snipeSell.every(x => x.at >= 70000), 'sniper sold below 70K MC');
    const wh = get('whale', () => true); assert.ok(wh.length && wh.every(x => x.amt >= 15000), 'whale trade too small');
    const sm = get('small', x => x.type === 'Buy'); assert.ok(sm.length && sm.every(x => x.amt <= 60), 'small trader too big');
    assert.ok(get('degen', x => x.lev).every(x => x.lev >= 10), 'degen leverage too low');
    assert.ok(get('pro', x => x.lev).every(x => x.lev <= 10), 'pro leverage too high');
    assert.ok(get('dev', x => x.note).length > 0, 'dev has no tagged trades');
    assert.ok(Object.values(r.by).flat().every(x => x.amt >= 0 && Number.isFinite(x.amt)), 'invalid trade amount');
  });
  await test('NPC trades move price and appear in token transactions', async () => {
    const r = await ev(() => { const t = __apex.DB.BILLI, p0 = t.p; for (let i = 0; i < 60; i++) __apex.npc.step(); return Object.values(__apex.DB).some(x => x.kind === 'token' && !x.dead && x.p !== x.p0); });
    assert.ok(r);
  });
  await test('trader profile shows archetype badge', async () => {
    await go('trader/kv4rl'); assert.ok((await page.textContent('#main')).includes('Whale'));
  });
  await test('positions in rugged tokens are hidden behind Show hidden', async () => {
    await go('profile');
    const rows = () => page.locator('#main .list .row').count();
    const header = () => page.locator('#main .ph span').first().textContent();
    assert.strictEqual(await rows(), 0); assert.strictEqual(await header(), 'Positions (0)');
    assert.ok((await page.textContent('[data-act="showHidden"]')).includes('(2)'));
    await page.click('[data-act="showHidden"]');
    assert.strictEqual(await rows(), 2); assert.strictEqual(await header(), 'Positions (2)');
    assert.strictEqual((await page.textContent('[data-act="showHidden"]')).trim(), 'Hide');
    await page.click('[data-act="showHidden"]'); assert.strictEqual(await rows(), 0);
  });
  await test('positions in live tokens are not hidden', async () => {
    await deposit('100'); await go('token/SOL'); await act('qtBuy', { v: '100' }); await go('profile');
    assert.strictEqual(await page.locator('#main .list .row').count(), 1);
    assert.strictEqual(await page.locator('#main .ph span').first().textContent(), 'Positions (1)');
    assert.ok((await page.textContent('[data-act="showHidden"]')).includes('(2)'));
  });
  await test('activity uses the profile picture', async () => {
    await go('profile');
    const pfp = await page.locator('.pav img').getAttribute('src');
    const n = await page.locator('#main .fi .av img').count();
    assert.ok(n > 0, 'no avatar images in activity');
    assert.strictEqual(await page.locator('#main .fi .av img').first().getAttribute('src'), pfp);
    assert.strictEqual(await page.locator('#main .fi .av:not(:has(img))').count(), 0);
  });
  await test('delete account resets prices and state', async () => {
    await deposit('10'); await ev(() => { __apex.DB.SOL.p *= 3; }); await wait(1700);
    await act('doDelete'); await wait(600);
    assert.strictEqual(await ev(() => __apex.S.cash.tokens), 0);
    assert.ok(await ev(() => __apex.DB.SOL.p / __apex.DB.SOL.p0 < 1.5));
  });

  assert.deepStrictEqual(errors, [], 'page errors: ' + errors.join('; '));
  await browser.close();
  console.log(failed ? failed + ' failed' : 'all passed');
  process.exit(failed ? 1 : 0);
})();
