// Usage: node render.js <template> <spec.json> <out.png>
// Spec fields replace {{field}} in the template. Photos are local paths or URLs.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const SIZES = { pin: [1000, 1500] };
(async () => {
  const [tpl, specFile, out] = process.argv.slice(2);
  const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
  let html = fs.readFileSync(path.join(__dirname, 'templates', tpl + '.html'), 'utf8');
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>');
  for (const [k, v] of Object.entries(spec)) html = html.split('{{' + k + '}}').join(k === 'photo' ? v : esc(v));
  const tmp = path.join(__dirname, 'templates', '.render.html');
  fs.writeFileSync(tmp, html);
  const [w, h] = SIZES[tpl];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: out, type: out.endsWith('.jpg') ? 'jpeg' : 'png', quality: out.endsWith('.jpg') ? 90 : undefined });
  await browser.close(); fs.unlinkSync(tmp);
  console.log('wrote', out);
})();
