// Leaderboard browser tests. Run: node build.js && node tests/leaderboard.e2e.js
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert'), { pathToFileURL } = require('url');
const URL_ = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const RANGES = ['24h', '7d', '30d', 'All'];
(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route(/^https?:/, r => r.abort());
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_);
  const wait = ms => page.waitForTimeout(ms);
  const ev = (f,a) => page.evaluate(f,a);
  const go = async h => { await ev(h => __apex.go(h),h); await wait(120); };
  const act = async (n,d) => { await ev(([n,d]) => __apex.ACT[n]({dataset:d,classList:{toggle(){}}},{stopPropagation(){}}),[n,d]); await wait(120); };
  const num = s => +s.replace(/[^0-9.\\-]/g,'');
  const readRows = () => ev(() => [...document.querySelectorAll('#main .list .row')].map(r => ({rk:r.querySelector('.rk').textContent.trim(),name:r.querySelector('.nm').firstChild.textContent.trim(),pnl:r.querySelector('.px').textContent.trim()})));
  let failed=0;
  const test=async(name,fn)=>{try{await fn();console.log('ok ',name)}catch(e){failed++;console.log('FAIL',name,'-',e.message.split('\\n')[0])}};
  await test('all ranges show 120 unique traders sorted by PnL',async()=>{
    await go('leaderboard');
    for(const R of RANGES){await act('lbR',{v:R});const rows=await readRows();assert.strictEqual(rows.length,120,R+' rows');rows.forEach((r,i)=>assert.strictEqual(r.rk,(i+1)+'.'));assert.strictEqual(new Set(rows.map(r=>r.name)).size,120);const v=rows.map(r=>num(r.pnl));for(let i=1;i<v.length;i++)assert.ok(v[i]<=v[i-1],R+' not descending');}
  });
  await test('trader profile reflects leaderboard PnL',async()=>{
    for(const R of RANGES){await go('leaderboard');await act('lbR',{v:R});const rows=await readRows();for(const i of [0,3,16,17,59,119]){await go('trader/'+encodeURIComponent(rows[i].name));await act('trRange',{v:R});const shown=(await page.locator('#main .d24').first().textContent()).trim();assert.ok(shown.startsWith(rows[i].pnl),R+' trader PnL mismatch');}}
  });
  await test('trader preview follows selected leaderboard range',async()=>{
    await go('leaderboard');await act('lbR',{v:'7d'});const rows=await readRows();await page.locator('#main .list .row .nm').nth(5).click();await wait(150);assert.ok((await page.textContent('#sb')).includes(rows[5].pnl));
  });
  await test('positions link to existing tokens',async()=>{
    await go('leaderboard');await act('lbR',{v:'24h'});await act('lbTab',{v:'positions'});const ids=await ev(()=>[...document.querySelectorAll('.pcard')].map(c=>c.dataset.id||''));assert.ok(ids.includes('MICRODUCK'));assert.ok(ids.includes('STONK'));
  });
  await test('existing trader names cannot be claimed',async()=>{
    await go('settings/profile');await page.fill('#e_username','kv4rl');await page.click('[data-act="saveProfile"]');await wait(150);assert.notStrictEqual(await ev(()=>__apex.S.user.username),'kv4rl');
  });
  assert.deepStrictEqual(errors,[],'page errors: '+errors.join('; '));await browser.close();console.log(failed?'failed '+failed:'all passed');process.exit(failed?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
