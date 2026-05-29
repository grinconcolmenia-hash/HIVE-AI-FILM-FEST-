import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/gabri/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer');
import fs from 'fs';
import path from 'path';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || 'page';
const widthArg = parseInt(process.argv[4] || '1440', 10);
const heightArg = parseInt(process.argv[5] || '900', 10);
const fullPage = process.argv[6] === 'full';

const dir = './screenshots';
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const existing = fs.readdirSync(dir).filter(f => f.endsWith('.png'));
const nums = existing.map(f => parseInt(f.match(/^(\d+)/)?.[1] || '0')).filter(n => !isNaN(n));
const next = nums.length ? Math.max(...nums) + 1 : 1;
const filename = `${String(next).padStart(2, '0')}-${label}.png`;
const outPath = path.join(dir, filename);

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: widthArg, height: heightArg });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

// Settle fonts + initial paint.
await new Promise(r => setTimeout(r, 1500));

if (fullPage) {
  // Scroll through the page in viewport-sized chunks so framer-motion's
  // whileInView animations fire for every section before we capture.
  await page.evaluate(async (vh) => {
    const total = document.documentElement.scrollHeight;
    let y = 0;
    const step = Math.max(200, Math.floor(vh * 0.8));
    while (y < total) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise(r => setTimeout(r, 350));
      y += step;
    }
    // back to top so screenshot starts from the hero
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise(r => setTimeout(r, 500));
  }, heightArg);
}

await page.screenshot({ path: outPath, fullPage });
await browser.close();
console.log(`Saved: ${outPath}`);
