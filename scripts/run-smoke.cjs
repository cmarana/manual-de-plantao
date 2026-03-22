const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const BASE = process.env.BASE_URL || 'http://localhost:8083';
const ROUTES = ['/', '/medications', '/protocols', '/prescriptions', '/auth'];
const OUT_DIR = path.resolve(__dirname, '..', 'smoke-screenshots');

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  let totalErrors = 0;

  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.error('[PAGE ERROR]', msg.text());
      totalErrors++;
    }
  });

  for (const route of ROUTES) {
    const url = new URL(route, BASE).toString();
    console.log('Visiting', url);
    try {
      const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      if (!resp) console.warn('No response for', url);
      const status = resp && resp.status();
      console.log('Status:', status);
      const safeName = route === '/' ? 'home' : route.replace(/[^a-z0-9]/gi, '_').replace(/^_+|_+$/g, '');
      const out = path.join(OUT_DIR, `${safeName}.png`);
      await page.screenshot({ path: out, fullPage: true });
      console.log('Saved screenshot', out);
    } catch (err) {
      console.error('Error visiting', url, err && err.message);
      totalErrors++;
    }
  }

  await browser.close();

  if (totalErrors > 0) {
    console.error(`Smoke test completed with ${totalErrors} errors.`);
    process.exit(2);
  }

  console.log('Smoke test completed with no console errors.');
  process.exit(0);
})();
