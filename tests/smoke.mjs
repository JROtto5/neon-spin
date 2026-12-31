// Headless smoke test: serve the folder, open the game in Chromium, play a little, fail on any error.
// Usage: node tests/smoke.mjs   (needs playwright-core; CHROME=/path/to/chrome, PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs)
// The game itself stays dependency-free: playwright-core is only installed by CI, outside the repo.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { chromium } = await import(process.env.PLAYWRIGHT_CORE ? pathToFileURL(process.env.PLAYWRIGHT_CORE).href : 'playwright-core');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '') || 'index.html';
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--mute-audio', '--no-sandbox'] });
const failures = [];
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) failures.push(msg); };

async function open(viewport, initScript) {
  const ctx = await browser.newContext({ viewport });
  if (initScript) await ctx.addInitScript(initScript.fn, initScript.arg);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('console', m => {
    // Fonts and CC0 sounds come from CDNs; a CDN hiccup isn't a game bug (the synth fallback covers sound).
    if (m.type() === 'error' && (m.location().url || '').startsWith(url)) errors.push(`console: ${m.text()}`);
  });
  await page.goto(url);
  await page.waitForSelector('#spinBtn');
  return { ctx, page, errors };
}
const text = (page, sel) => page.$eval(sel, el => el.textContent.trim());

// 1. A new player on desktop: three hand spins land and are counted.
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  check((await text(page, '#coins')) === '300', 'fresh game starts with 300 coins');
  for (let n = 1; n <= 3; n++) {
    await page.click('#spinBtn');
    await page.waitForFunction(n => document.querySelector('#spins').textContent.trim() === String(n), n, { timeout: 10000 })
      .catch(() => {});
    await page.waitForTimeout(2500); // let the reels stop before the next pull
  }
  check((await text(page, '#spins')) === '3', `three hand spins counted (spins = ${await text(page, '#spins')})`);
  check(errors.length === 0, `desktop: no console errors ${errors.join(' | ')}`);
  await ctx.close();
}

// 2. Phone: the machine fits, no sideways scroll.
{
  const { ctx, page, errors } = await open({ width: 390, height: 844 });
  await page.click('#spinBtn');
  await page.waitForTimeout(2500);
  const sw = await page.evaluate(() => document.scrollingElement.scrollWidth);
  check(sw <= 390, `phone 390x844: no sideways scroll (scrollWidth = ${sw})`);
  // the win banner sits on the reels and never covers the result line under them
  const gap = await page.evaluate(() => { showBigWin(2, 12345); const b = document.getElementById('bigwin').getBoundingClientRect(), r = document.getElementById('result').getBoundingClientRect(); return Math.round(r.top - b.bottom); });
  check(gap >= 0, `phone: win banner clears the result line (gap = ${gap}px)`);
  // the SPIN dock shows only while the real SPIN button is off screen, and it spins
  const dockAt = async () => { await page.waitForTimeout(400); return page.$eval('#spinDock', d => getComputedStyle(d).display !== 'none'); };
  check(!(await dockAt()), 'phone: no SPIN dock while the SPIN button is on screen');
  await page.evaluate(() => document.getElementById('genList').scrollIntoView());
  check(await dockAt(), 'phone: SPIN dock appears when the SPIN button scrolls away');
  const before = await text(page, '#spins');
  await page.click('#dockSpin');
  await page.waitForTimeout(2500);
  check((await text(page, '#spins')) === String(+before + 1), 'phone: the SPIN dock spins');
  check(errors.length === 0, `phone: no console errors ${errors.join(' | ')}`);
  await ctx.close();
}

// 3. An old save (from before later fields were added) still loads and migrates.
{
  const save = await readFile(join(root, 'tests/fixtures/old-save.json'), 'utf8');
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, {
    fn: s => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('neonSpinSave_v5', s); sessionStorage.setItem('seeded', '1'); } },
    arg: save,
  });
  await page.waitForTimeout(500);
  check((await text(page, '#spins')) === '140', `old save loads (spins = ${await text(page, '#spins')}, expected 140)`);
  await page.click('#spinBtn');
  await page.waitForTimeout(2500);
  check((await text(page, '#spins')) === '141', 'old save keeps playing after migration');
  check(errors.length === 0, `old save: no console errors ${errors.join(' | ')}`);
  await ctx.close();
}

// 4. Cashing out keeps progress toward the ending (lifetime coins) and makes the next run stronger.
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  const r = await page.evaluate(async () => {
    S.coins = 1e12; S.totalEarned = 2e12; S.runEarned = 2e12; updateUI();
    const life0 = lifetime(), ceil0 = (winCeiling() - 1e4) / Math.pow(S.coins, 0.6);
    doPrestige(); await new Promise(r => setTimeout(r, 50));
    [...document.querySelectorAll('#mRow button')].find(b => /Cash Out/.test(b.textContent)).click();
    return { life0, life1: lifetime(), chips: S.chipsBanked, run: S.totalEarned, ceilGain: ((winCeiling() - 1e4) / Math.pow(S.coins, 0.6)) / ceil0, end: document.getElementById('endText').textContent };
  });
  check(r.run === 0 && r.life1 === r.life0, `prestige: run resets, lifetime kept (${r.life0} -> ${r.life1})`);
  check(r.chips >= 1 && r.ceilGain > 1.2, `prestige: chips banked (${r.chips}) raise the win ceiling (x${r.ceilGain.toFixed(2)})`);
  check(/Infinite Jackpot/.test(r.end) && /best run 2\.00T/.test(r.end), `ending progress shows lifetime + best run ("${r.end}")`);
  check(errors.length === 0, `prestige: no console errors ${errors.join(' | ')}`);
  await ctx.close();
}

// 5. Symbol collection: a full line of a symbol collects it once and raises the win ceiling.
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 });
  const r = await page.evaluate(() => {
    const cherry = SYMBOLS.find(s => s.name === 'Cherry'), wild = SYMBOLS.find(s => s.wild);
    const c0 = winCeiling() - 1e4; // the flat +1e4 floor hides the multiplier at 300 coins
    const res = evaluate(Array.from({ length: reelCount() }, () => Array(rowCount()).fill(cherry)));
    collect(res.full); collect(res.full);
    const allWild = evaluate(Array.from({ length: reelCount() }, () => Array(rowCount()).fill(wild)));
    return { full: res.full.map(s => s.name), coll: Object.keys(S.coll), gain: (winCeiling() - 1e4) / c0, head: document.getElementById('collHead').textContent, wildFull: allWild.full.length };
  });
  check(r.full.join() === 'Cherry' && r.coll.join() === 'Cherry', `collection: a cherry line collects Cherry once (${r.coll.join()})`);
  check(r.gain > 1.04 && /1\/7 collected/.test(r.head), `collection: ceiling x${r.gain.toFixed(3)}, header "${r.head}"`);
  check(r.wildFull === 0, 'collection: an all-wild line collects nothing');
  check(errors.length === 0, `collection: no console errors ${errors.join(' | ')}`);
  await ctx.close();
}

await browser.close();
server.close();
console.log(failures.length ? `\n${failures.length} check(s) failed` : '\nall checks passed');
process.exit(failures.length ? 1 : 0);
