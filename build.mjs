// Makes svg/, png/, preview.png and the README's table from icons.json: npm run build
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { drawIcon } from './icons.js';

const set = JSON.parse(readFileSync('icons.json', 'utf8')), { icons } = set;
for (const d of ['svg', 'png']) { rmSync(d, { recursive: true, force: true }); mkdirSync(d); }
for (const i of icons) writeFileSync(`svg/${i.id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${set.viewBox}"><!-- Sealed product icons by Every Last Pack, everylastpack.com. Free to use (CC0). --><title>${i.name}</title>${i.svg}</svg>\n`);

const rows = icons.map((i) => `| \`${i.id}\` | ${i.name} | ${i.about} | ${i.game === 'magic' ? 'Magic' : 'Any'} |\n`).join('');
writeFileSync('README.md', readFileSync('README.md', 'utf8').replace(/(\|---\|---\|---\|---\|\n)[^]*?(<!-- \/icons -->)/, (_, top, end) => top + rows + end));

const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 512, height: 512 } });
for (const i of icons) {
  await page.setContent(`<style>body{margin:0}svg{display:block;width:512px}</style><svg viewBox="${set.viewBox}">${i.svg}</svg>`);
  await page.screenshot({ path: `png/${i.id}.png`, omitBackground: true });
}
// One picture of them all, for the README.
const font = readFileSync('node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2', 'base64');
const cell = (i) => `<figure>${drawIcon(set, i.id, 'ELP')}<figcaption>${i.name}</figcaption></figure>`;
await page.setViewportSize({ width: 900, height: 900 });
await page.setContent(`<style>@font-face{font-family:Rubik;font-weight:300 900;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#fff;color:#142120;font:600 14px/1.25 Rubik,system-ui,sans-serif}main{display:grid;grid-template-columns:repeat(5,1fr);gap:22px 8px;padding:28px 20px}figure{margin:0;display:grid;justify-items:center;gap:8px;text-align:center}svg{width:84px}</style><main>${icons.map(cell).join('')}</main>`);
await page.evaluate(() => document.fonts.ready);
await page.locator('main').screenshot({ path: 'preview.png' });
await browser.close();
console.log(`${icons.length} icons`);
