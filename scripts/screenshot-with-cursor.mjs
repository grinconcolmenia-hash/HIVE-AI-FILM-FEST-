import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/gabri/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer');
import fs from 'fs';
import path from 'path';

// Screenshot with the puppeteer-simulated cursor positioned at (cx, cy) inside the viewport,
// so cursor-driven effects (Spotlight, HeroBackgroundReveal) show in the capture.

const url = process.argv[2] || 'http://localhost:3001';
const label = process.argv[3] || 'with-cursor';
const cx = parseInt(process.argv[4] || '720', 10);
const cy = parseInt(process.argv[5] || '450', 10);

const dir = './screenshots';
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const existing = fs.readdirSync(dir).filter(f => f.endsWith('.png'));
const nums = existing.map(f => parseInt(f.match(/^(\d+)/)?.[1] || '0')).filter(n => !isNaN(n));
const next = nums.length ? Math.max(...nums) + 1 : 1;
const outPath = path.join(dir, `${String(next).padStart(2, '0')}-${label}.png`);

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
await new Promise(r => setTimeout(r, 2000)); // let decrypt animation settle
await page.mouse.move(cx, cy);
await new Promise(r => setTimeout(r, 350)); // let cursor effects update via rAF
await page.screenshot({ path: outPath, fullPage: false });
await browser.close();
console.log(`Saved: ${outPath} (cursor at ${cx},${cy})`);
