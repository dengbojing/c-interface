import React from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App } from '../src/App.jsx';
import { contact } from '../src/contact.js';
import { defaultLocale, locales, messages } from '../src/i18n.js';
import illustration from '../src/pixel-desk.webp';

export const siteUrl = 'https://coci.uk';

function PageHead({ locale }) {
  const { id, path } = locale;
  const t = messages[id];
  const url = siteUrl + path;
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': siteUrl + '/#organization',
    name: t.companyName,
    alternateName: t.brand,
    legalName: messages[defaultLocale].companyName,
    url: siteUrl + '/',
    email: contact.email,
    address: contact.address[id],
  };

  return (
    <>
      <title>{t.metaTitle}</title>
      <meta name="description" content={t.metaDescription} />
      <link rel="canonical" href={url} />
      {locales.map((item) => (
        <link key={item.id} rel="alternate" hrefLang={item.id} href={siteUrl + item.path} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={siteUrl + '/'} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={t.brand} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={t.metaTitle} />
      <meta property="og:description" content={t.metaDescription} />
      <meta property="og:image" content={siteUrl + illustration} />
      <meta property="og:image:alt" content={t.imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replaceAll('<', '\\u003c'),
      }} />
    </>
  );
}

export function renderPage(template, locale) {
  const links = renderToStaticMarkup(
    <noscript>
      <nav className="shell" aria-label={messages[locale.id].language}>
        {locales.map(({ id, path, label }) => <a key={id} href={path} lang={id} hrefLang={id}>{label}</a>)}
      </nav>
    </noscript>,
  );
  return template
    .replace('<html lang="zh-CN">', `<html lang="${locale.id}">`)
    .replace('<!--page-head-->', () => renderToStaticMarkup(<PageHead locale={locale} />))
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(<App locale={locale.id} />)}</div>`)
    .replace('<!--language-links-->', () => links);
}
