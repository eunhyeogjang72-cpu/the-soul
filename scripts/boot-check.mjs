// 묶은 게임(dist)을 브라우저로 열어 타이틀까지 켜지는지 본다.
// 사용: node boot-check.mjs <dist 폴더> [화면 저장 경로]
// Godot 은 게임이 시작되면 로딩 화면(#status)을 지우고, 시작에 실패하면 남겨 둔다.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const [directory, screenshot] = process.argv.slice(2);
if (!directory) throw new Error('Usage: node boot-check.mjs <dist-directory> [screenshot.png]');
const root = path.resolve(directory);
const timeout = Number(process.env.BOOT_TIMEOUT_MS || 240000);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.css': 'text/css', '.webmanifest': 'application/manifest+json' };
const server = createServer((request, response) => {
  let name = decodeURIComponent(request.url.split('?')[0]);
  if (name === '/') name = '/index.html';
  const file = path.join(root, name);
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  response.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

const errors = [];
let failure = '';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (/SCRIPT ERROR|Parse Error|Failed to load/i.test(message.text())) errors.push(message.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  try {
    await page.waitForFunction(() => !document.getElementById('status'), null, { timeout });
    await page.waitForTimeout(3000);
    const image = await page.screenshot();
    if (screenshot) writeFileSync(screenshot, image);
    // 검은 화면은 PNG 가 몇 KB 로 압축된다. 타이틀 화면은 수백 KB 다.
    if (image.length < 100 * 1024) failure = `the screen looks blank (${image.length} bytes)`;
  } catch {
    failure = `the game did not start within ${timeout / 1000}s`;
  }
} finally {
  await browser.close();
  server.close();
}
if (!failure && errors.length) failure = `${errors.length} error(s) while starting`;
if (failure) {
  console.error(`BOOT_CHECK_FAILED: ${failure}`);
  // 공개 기록에 남으므로 개수와 첫 줄만 짧게 보여 준다.
  if (errors.length) console.error(errors[0].split('\n')[0].slice(0, 160));
  process.exit(1);
}
console.log('BOOT_CHECK_OK: the title screen is up with no errors');
