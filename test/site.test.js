import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { caseStudies } from '../src/cases.js';
import { contact } from '../src/contact.js';
import { blogUrl } from '../src/lab.js';
import { locales, localeUrl, messages, resolveLocale } from '../src/i18n.js';

const origin = 'https://coci.uk';
const read = (file) => readFile(join('dist', file), 'utf8');

for (const { id, path } of locales) {
  test(`${id} contains the complete homepage and search metadata before JavaScript runs`, async () => {
    const html = await read(join(path, 'index.html'));
    const t = messages[id];
    const [head, body] = html.split('</head>');
    assert.ok(head.includes(`<html lang="${id}">`));
    assert.ok(head.includes(`<title>${t.metaTitle}</title>`));
    assert.ok(head.includes(`name="description" content="${t.metaDescription}"`));
    assert.ok(head.includes(`rel="canonical" href="${origin}${path}"`));
    assert.ok(head.includes(`property="og:url" content="${origin}${path}"`));
    const image = head.match(/property="og:image" content="([^"]+)"/)[1];
    assert.equal(new URL(image).origin, origin);
    await access(join('dist', new URL(image).pathname));
    for (const locale of [...locales, { id: 'x-default', path: '/' }]) {
      assert.ok(head.toLowerCase().includes(`rel="alternate" hreflang="${locale.id.toLowerCase()}" href="${origin}${locale.path}"`));
    }
    const organization = JSON.parse(head.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
    assert.equal(organization.name, t.companyName);
    assert.equal(organization.email, contact.email);
    assert.equal(organization.address, contact.address[id]);
    assert.equal(body.match(/<h1\b/g)?.length, 1);
    const footer = body.match(/<footer\b[^>]*>(.*?)<\/footer>/s)[1].replace(/<[^>]+>/g, '');
    assert.ok(footer.includes(`${t.companyName}© 2026 ${t.copyright}`));
    for (const text of [...t.hero, t.companyName, contact.email, contact.address[id]]) {
      assert.ok(body.includes(text), text);
    }
    assert.ok(body.includes(blogUrl));
    assert.ok(body.includes(t.lab.intro));
    // The visual transition is in the static first screen, before the technology hub.
    const bridge = body.indexOf('class="circuit-bridge" aria-hidden="true"');
    const tech = body.indexOf('id="technology"');
    const hub = body.indexOf('class="circuit-hub"');
    assert.ok(bridge > 0 && bridge < tech && tech < hub);
    for (const [title, description] of t.directions) {
      assert.ok(body.includes(title));
      assert.ok(body.includes(description));
    }
    assert.equal(t.connection.details.length, t.directions.length);
    for (const detail of t.connection.details) {
      assert.ok(body.includes(detail.intro));
      for (const [name, summary] of detail.capabilities) {
        assert.ok(body.includes(name));
        assert.ok(body.includes(summary));
      }
      for (const step of detail.flow) assert.ok(body.includes(step));
    }
    assert.equal(body.match(/aria-pressed="true"/g)?.length, 1);
    assert.equal(body.match(/aria-pressed="false"/g)?.length, 2);
    for (const entry of caseStudies) {
      const product = t.cases[entry.id];
      assert.ok(body.includes(product.name));
      if (entry.href) {
        assert.ok(product.link);
        assert.ok(body.includes(`href="${entry.href}" aria-label="${product.link}"`));
      }
    }
    for (const [, asset] of html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)) {
      await access(join('dist', asset));
    }
  });
}

test('robots points to a sitemap with only canonical pages', async () => {
  const robots = await read('robots.txt');
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  const sitemap = await read('sitemap.xml');
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
  assert.deepEqual(urls.sort(), [origin + '/', origin + '/en/', origin + '/zh-tw/']);
});

test('legacy language links retain unrelated parameters and section anchors', () => {
  const url = new URL('/?lang=en&ref=example#cases', origin);
  assert.equal(localeUrl(url, resolveLocale(url, 'zh-TW')).href, origin + '/en/?ref=example#cases');
  assert.equal(resolveLocale(new URL('/en/', origin), 'zh-TW').id, 'en');
  assert.equal(resolveLocale(new URL('/zh-tw/', origin), 'en').id, 'zh-TW');
  assert.equal(resolveLocale(new URL('/?lang=zh-CN', origin), 'en').id, 'zh-CN');
  assert.equal(resolveLocale(new URL('/', origin), 'en').id, 'en');
  assert.equal(resolveLocale(new URL('/?lang=unknown', origin), 'invalid').id, 'zh-CN');
});
