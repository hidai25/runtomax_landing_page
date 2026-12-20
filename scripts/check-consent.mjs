import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve('out');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer(async (request, response) => {
  try {
    let file = resolve(root, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    if (file !== root && !file.startsWith(root + '/')) throw new Error('outside root');
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    response.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
    response.end(await readFile(file));
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
let tags = 0;
let hits = 0;
await context.route('https://www.googletagmanager.com/gtag/js**', async route => {
  tags++;
  await route.continue();
});
await context.route('**/g/collect**', async route => {
  hits++;
  await route.fulfill({ status: 204, body: '' });
});
const page = await context.newPage();
try {
  await page.goto(origin + '/');
  await page.getByRole('button', { name: 'Reject analytics' }).waitFor();
  assert.equal(tags, 0, 'tag must not load before consent');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Analytics settings' }).waitFor();
  assert.equal(tags, 0, 'tag must not load after rejection');
  await page.getByRole('button', { name: 'Analytics settings' }).click();
  await page.getByRole('button', { name: 'Accept analytics' }).click();
  await page.waitForFunction(() => document.querySelector('#rtm-ga-script'));
  await page.waitForTimeout(500);
  assert.equal(tags, 1, 'tag must load after acceptance');
  for (let i = 0; i < 20 && hits === 0; i++) await page.waitForTimeout(500);
  assert(hits > 0, 'Google Analytics must attempt to send an accepted page view');
  await page.getByRole('button', { name: 'Analytics settings' }).click();
  await Promise.all([page.waitForEvent('load'), page.getByRole('button', { name: 'Reject analytics' }).click()]);
  await page.getByRole('button', { name: 'Analytics settings' }).waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('rtm-website-analytics-choice-v1')), 'rejected');
  assert.equal(tags, 1, 'withdrawal must prevent another tag load');
  await page.goto(origin + '/fr/');
  await page.getByRole('button', { name: 'Paramètres d’analyse' }).waitFor();
  assert.equal(tags, 1, 'rejection must persist on French pages');
  await page.goto(origin + '/');
  await page.getByRole('button', { name: 'Analytics settings' }).click();
  await page.getByRole('button', { name: 'Accept analytics' }).click();
  await page.waitForFunction(() => document.querySelector('#rtm-ga-script'));
  await page.waitForTimeout(500);
  assert.equal(tags, 2);
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('blocked'); }; });
  await page.getByRole('button', { name: 'Analytics settings' }).click();
  await Promise.all([page.waitForEvent('load'), page.getByRole('button', { name: 'Reject analytics' }).click()]);
  await page.getByRole('button', { name: 'Reject analytics' }).waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('rtm-website-analytics-choice-v1')), null);
  assert.equal(tags, 2, 'withdrawal clears acceptance even if saving rejection fails');
  const blocked = await browser.newContext();
  await blocked.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new Error('blocked'); };
  });
  const blockedPage = await blocked.newPage();
  await blockedPage.goto(origin + '/');
  await blockedPage.getByRole('button', { name: 'Accept analytics' }).click();
  await blockedPage.getByText("Your browser could not save your choice.", { exact: false }).waitFor();
  assert.equal(await blockedPage.locator('#rtm-ga-script').count(), 0, 'cannot enable analytics if consent cannot be saved');
  await blocked.close();
  const guides = await browser.newContext();
  try {
    // Observe the website's gtag calls without sending test taps to GA4 or Apple.
    await guides.route('https://www.googletagmanager.com/**', route => route.fulfill({ contentType: 'text/javascript', body: '' }));
    const guide = await guides.newPage();
    async function tap(id, type = 'click', button = 0) {
      return guide.locator('#' + id).evaluate((link, { type, button }) => {
        link.addEventListener(type, e => e.preventDefault(), { once: true });
        link.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, button }));
        return Array.from(window.dataLayer || [])
          .filter(args => args[0] === 'event' && ['guide_app_store_click', 'website_app_store_click'].includes(args[1]))
          .map(args => ({ ...args[2], event: args[1] }));
      }, { type, button });
    }
    await guide.goto(origin + '/');
    await guide.getByRole('button', { name: 'Accept analytics' }).waitFor();
    assert.deepEqual(await tap('app-store-hero'), []);
    const path = '/guides/apple-watch-run-map-missing/';
    await guide.goto(origin + path + '?utm_source=test#example');
    await guide.getByRole('button', { name: 'Accept analytics' }).waitFor();
    assert.deepEqual(await tap('app-store-nav'), []);
    await guide.getByRole('button', { name: 'Reject analytics' }).click();
    assert.deepEqual(await tap('app-store-bottom'), []);
    await guide.getByRole('button', { name: 'Analytics settings' }).click();
    await guide.getByRole('button', { name: 'Accept analytics' }).click();
    await guide.waitForFunction(() => typeof window.gtag === 'function');
    for (const [index, id] of ['app-store-nav', 'app-store-bottom'].entries()) {
      const events = await tap(id);
      assert.equal(events.length, index + 1);
      assert.equal(events[index].event, 'guide_app_store_click');
      assert.equal(events[index].page_location, origin + path);
      assert.equal(events[index].link_id, id);
      assert.equal(new URL(events[index].link_url).searchParams.get('ct'), 'website-guides');
    }
    assert.equal((await tap('app-store-nav', 'auxclick', 2)).length, 2);
    assert.equal((await tap('app-store-nav', 'auxclick', 1)).length, 3);
    for (const [pagePath, placements] of [
      ['/', ['nav', 'hero', 'pricing', 'footer']],
      ['/fr/', ['nav', 'hero', 'bottom']],
      ['/fr/guides/', ['nav']],
      ['/features/apple-watch/', ['nav', 'bottom']],
    ]) {
      await guide.goto(origin + pagePath + '?utm_source=test#example');
      await guide.waitForFunction(() => typeof window.gtag === 'function');
      for (const [index, placement] of placements.entries()) {
        const id = 'app-store-' + placement;
        const events = await tap(id);
        assert.equal(events.length, index + 1);
        assert.equal(events[index].event, 'website_app_store_click');
        assert.equal(events[index].page_location, origin + pagePath);
        assert.equal(events[index].link_id, id);
        assert.equal(new URL(events[index].link_url).searchParams.get('ct'), 'website');
      }
    }
    await guide.goto(origin + '/guides/apple-watch-treadmill-distance/');
    await guide.waitForFunction(() => typeof window.gtag === 'function');
    const taps = await tap('app-store-treadmill-next-run');
    assert.equal(taps.length, 1);
    assert.equal(taps[0].event, 'guide_app_store_click');
    const frPath = '/fr/guides/distance-tapis-apple-watch/';
    await guide.goto(origin + frPath);
    await guide.waitForFunction(() => typeof window.gtag === 'function');
    const [inArticle] = await tap('app-store-treadmill-health');
    assert.equal(inArticle.event, 'guide_app_store_click');
    assert.equal(inArticle.page_location, origin + frPath);
    assert.equal(inArticle.link_id, 'app-store-treadmill-health');
    await guide.getByRole('button', { name: 'Paramètres d’analyse' }).click();
    await Promise.all([guide.waitForEvent('load'), guide.getByRole('button', { name: 'Refuser l’analyse' }).click()]);
    await guide.getByRole('button', { name: 'Paramètres d’analyse' }).waitFor();
    assert.deepEqual(await tap('app-store-nav'), []);
    await guide.goto(origin + '/');
    await guide.getByRole('button', { name: 'Analytics settings' }).waitFor();
    assert.deepEqual(await tap('app-store-hero'), []);
  } finally {
    await guides.close();
  }
  console.log('Consent and guide tap browser checks passed');
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
