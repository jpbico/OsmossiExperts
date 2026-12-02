// Usage: node render.js <template> <spec.json> <out.(jpg|png)>
// Templates: pin, feed, carousel, story, reel. Each `.page` becomes one image;
// multi-page templates write <out>_p1.jpg, <out>_p2.jpg, ...
// Spec fields replace {{field}}; fields ending in "photo" are file paths/URLs.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

async function render(tpl, spec, out) {
  let html = fs.readFileSync(path.join(__dirname, 'templates', tpl + '.html'), 'utf8');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
  for (const [k, v] of Object.entries(spec))
    html = html.split('{{' + k + '}}').join(k.endsWith('photo') ? v : esc(v));
  const missing = [...new Set(html.match(/\{\{\w+\}\}/g) || [])];
  if (missing.length) throw new Error('Spec is missing: ' + missing.join(', '));
  const tmp = path.join(__dirname, 'templates', '.render.html');
  fs.writeFileSync(tmp, html);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  const pages = await page.$$('.page');
  const ext = path.extname(out), base = out.slice(0, -ext.length), files = [];
  for (let i = 0; i < pages.length; i++) {
    const f = pages.length === 1 ? out : `${base}_p${i + 1}${ext}`;
    await pages[i].screenshot({ path: f, type: ext === '.png' ? 'png' : 'jpeg', quality: ext === '.png' ? undefined : 90 });
    files.push(f);
  }
  await browser.close();
  return files;
}

module.exports = { render };

if (require.main === module) {
  const [tpl, specFile, out] = process.argv.slice(2);
  render(tpl, JSON.parse(fs.readFileSync(specFile, 'utf8')), out)
    .then(f => console.log('wrote', f.join(', ')))
    .catch(e => { console.error(e.message); process.exit(1); });
}
