// Build a one-pager: node template/build.js <src.html> <out-dir> <slug>
// Inlines the shared CSS and only the icons the page uses, writes <out-dir>/<slug>.html,
// renders an edge-to-edge US Letter PDF <out-dir>/<slug>.pdf, and reports whether the sheet overflows.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const [src, out, slug] = process.argv.slice(2);
  if (!src || !out || !slug) {
    console.error('Usage: node template/build.js <src.html> <out-dir> <slug>');
    process.exit(2);
  }
  const T = __dirname;
  let html = fs.readFileSync(src, 'utf8')
    .replace('{{CSS}}', fs.readFileSync(path.join(T, 'onepager.css'), 'utf8'))
    .replace(/\{\{PDF\}\}/g, slug + '.pdf');

  // Icon sprite: only the icons referenced as href="#i-<name>"
  const used = new Set([...html.matchAll(/href="#i-([a-z0-9-]+)"/g)].map(m => m[1]));
  const lib = JSON.parse(fs.readFileSync(path.join(T, 'icons.json'), 'utf8'));
  for (const u of used) if (!lib[u]) throw new Error('missing icon ' + u);
  const sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    [...used].map(u => '<symbol id="i-' + u + '" viewBox="0 0 24 24">' + lib[u] + '</symbol>').join('') + '</svg>';
  html = html.replace('{{ICONS}}', sprite);

  fs.mkdirSync(out, { recursive: true });
  const outHtml = path.resolve(out, slug + '.html');
  fs.writeFileSync(outHtml, html);

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1100, height: 1150 } });
  await page.goto('file://' + outHtml);
  await page.waitForTimeout(900); // let web fonts settle
  const m = await page.evaluate(() => {
    const s = document.querySelector('.sheet');
    return { scroll: s.scrollHeight, client: s.clientHeight };
  });
  const over = m.scroll > m.client;
  console.log('sheet height', m.scroll, 'of', m.client, over ? 'OVERFLOW' : 'ok');
  await page.addStyleTag({ content: '@media print{@page{size:letter;margin:0}.sheet{zoom:1!important;width:8.5in!important;height:11in!important;margin:0!important}}' });
  await page.pdf({ path: path.join(out, slug + '.pdf'), width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  process.exitCode = over ? 1 : 0;
})();
