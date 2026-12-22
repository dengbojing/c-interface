import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { build } from 'vite';
import { locales } from '../src/i18n.js';

// Compile the same JSX and asset imports for the browser and the static renderer.
await build();
await build({
  build: {
    ssr: 'scripts/render.jsx',
    outDir: 'node_modules/.vite/prerender',
    rollupOptions: { output: { entryFileNames: 'render.mjs' } },
  },
});

const { renderPage, siteUrl } = await import('../node_modules/.vite/prerender/render.mjs');
const template = await readFile('dist/index.html', 'utf8');
for (const locale of locales) {
  const dir = join('dist', locale.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), renderPage(template, locale));
}

const urls = locales.map(({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
await writeFile('dist/robots.txt', `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
