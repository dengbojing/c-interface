import React, { useEffect, useState } from 'react';
import interfaceMark from './interface-mark.svg';
import { Workstation } from './Workstation.jsx';
import { caseStudies } from './cases.js';
import { contact, mapEmbedUrl, mapUrl } from './contact.js';
import { loadLocale, locales, messages, persistLocale } from './i18n.js';

function PixelIcon({ name }) {
  const paths = {
    code: <><path d="M5 5h22v3h2v16H3V8h2zM7 9v11h18V9z" fillRule="evenodd" /><path d="M10 13v3h3v-2h-1v-1zm11 0h-2v1h-1v2h3zM15 11h2v7h-2z" /><path d="M12 24h8v3h8v2H4v-2h8z" className="pixel-accent" /></>,
    data: <><path d="M7 4h18v3h3v18h-3v3H7v-3H4V7h3zm0 4v4h18V8zm0 7v3h18v-3zm0 6v3h18v-3z" fillRule="evenodd" /><path d="M22 20h3v3h-3z" className="pixel-accent" /></>,
    integrate: <><path d="M11 2h10v10h-4v4h10v5h-3v-2h-7v2h-3v-2H7v2H4v-5h10v-4h-3zm3 3v4h4V5z" fillRule="evenodd" /><path d="M1 21h9v9H1zm3 3v3h3v-3zm8-3h9v9h-9zm3 3v3h3v-3zm8-3h9v9h-9zm3 3v3h3v-3z" fillRule="evenodd" className="pixel-accent" /></>,
    list: <path d="M6 3h20v26H6zm3 3v20h14V6zm2 4h10v2H11zm0 5h10v2H11zm0 5h7v2h-7z" fillRule="evenodd" />,
    check: <path d="M3 3h26v26H3zm3 3v20h20V6zm3 10 3-3 3 3 6-6 3 3-9 9z" fillRule="evenodd" />,
    layers: <><path d="m16 3 15 8-15 8L1 11zm0 4-8 4 8 4 8-4z" fillRule="evenodd" /><path d="m2 16 14 7 14-7v4l-14 7-14-7z" className="pixel-accent" /><path d="m2 23 14 7 14-7v4l-14 7-14-7z" transform="translate(0 -3)" /></>,
  };
  return <svg className="pixel-icon" viewBox="0 0 32 32" fill="currentColor" shapeRendering="crispEdges" focusable="false" aria-hidden="true">{paths[name]}</svg>;
}

const anchors = ['technology', 'cases', 'about', 'contact'];
const directionIcons = ['code', 'data', 'integrate'];
const stepIcons = ['list', 'code', 'check'];

function SectionHeading({ id, label, english }) {
  return (
    <header className="section-heading">
      <div><h2 id={id}>{label}</h2>{english && <span aria-hidden="true" className="mono">{english}</span>}</div>
      <i aria-hidden="true" />
    </header>
  );
}

function Header({ t, locale, onChange }) {
  return (
    <header id="top" className="site-header">
      <div className="shell header-inner">
        <a href="#top" className="brand" aria-label={t.home}><img className="pixel-icon brand-mark" src={interfaceMark} width="32" height="32" alt="" /><span>{t.brand}</span></a>
        <div className="header-controls">
          <nav aria-label={t.navigation}>{anchors.map((id, index) => <a key={id} href={'#' + id}>{t.nav[index]}</a>)}</nav>
          <select className="language-select" aria-label={t.language} value={locale} onChange={(event) => onChange(event.target.value)}>
            {locales.map(({ id, label }) => <option key={id} value={id} lang={id}>{label}</option>)}
          </select>
        </div>
      </div>
    </header>
  );
}

function Hero({ t, locale }) {
  return (
    <section className="hero desk-hero" aria-labelledby="hero-title">
      <div className="shell">
        <Workstation t={t} locale={locale}>
          <div className="hero-copy desk-copy">
            <h1 id="hero-title">{t.hero.map((line) => <span key={line}>{line}</span>)}</h1>
            <p>{t.heroText}</p>
            <a className="primary-action" href="#technology">{t.heroAction} <span aria-hidden="true">›</span></a>
          </div>
        </Workstation>
      </div>
    </section>
  );
}

function Technology({ t, showEnglishLabels }) {
  return (
    <section id="technology" className="tech-section" aria-labelledby="technology-title">
      <div className="shell">
        <SectionHeading id="technology-title" label={t.nav[0]} english={showEnglishLabels && 'TECHNOLOGY'} />
        <div className="tech-grid">
          {t.directions.map(([title, text], index) => (
            <article className="tech-panel notch" key={directionIcons[index]}>
              <PixelIcon name={directionIcons[index]} /><div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <section className="process notch" aria-labelledby="process-title">
          <div className="process-heading"><h3 id="process-title">{t.process}</h3>{showEnglishLabels && <span aria-hidden="true" className="mono">PROCESS</span>}</div>
          <ol>
            {t.steps.map(([title, text], index) => (
              <li key={stepIcons[index]}><PixelIcon name={stepIcons[index]} /><div><strong>{title}</strong><p>{text}</p></div></li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}

function CaseStudies({ t, showEnglishLabels }) {
  return (
    <section id="cases" className="products-section" aria-labelledby="cases-title">
      <div className="shell">
        <span id="products" className="legacy-anchor" aria-hidden="true" />
        <SectionHeading id="cases-title" label={t.nav[1]} english={showEnglishLabels && 'CASE STUDIES'} />
        <div className="product-list">
          {caseStudies.map(({ id, icon, href }) => {
            const product = t.cases[id];
            return (
              <article className="product-row notch" key={id} aria-labelledby={id + '-title'}>
                <PixelIcon name={icon} />
                <h3 id={id + '-title'}>{product.name}</h3><p>{product.description}</p>
                {href && <a className="product-link" href={href} aria-label={product.link}><span aria-hidden="true">↗</span></a>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About({ t }) {
  return <footer id="about" className="about" aria-labelledby="about-title">
    <div className="shell about-grid">
      <a className="brand" href="#top" aria-label={t.toTop}><img className="pixel-icon brand-mark" src={interfaceMark} width="32" height="32" alt="" /><span>{t.brand}</span></a>
      <div><h2 id="about-title">{t.nav[2]}</h2><p className="about-company">{t.companyName}</p><p>{t.about}</p></div>
      <a className="back-top mono" href="#top"><span aria-hidden="true">⌃</span> {t.toTop}</a>
    </div>
  </footer>;
}

function Contact({ t, locale, showEnglishLabels }) {
  const copy = t.contact;
  const address = contact.address[locale] ?? contact.address['zh-CN'];
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="shell">
        <SectionHeading id="contact-title" label={t.nav[3]} english={showEnglishLabels && 'CONTACT'} />
        <div className="contact-grid">
          <article className="contact-card notch" aria-labelledby="contact-details">
            <h3 id="contact-details">{copy.heading}</h3>
            <p>{copy.intro}</p>
            <dl className="contact-details">
              <div><dt>{copy.location}</dt><dd>{address}</dd></div>
              {contact.email && <div><dt>{copy.email}</dt><dd><a href={'mailto:' + contact.email}>{contact.email}</a></dd></div>}
            </dl>
            {!contact.email && <p>{copy.pending}</p>}
          </article>
          <div className="contact-map notch">
            <div className="map-stage">
              <iframe src={mapEmbedUrl} title={copy.mapTitle} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
            </div>
            <div className="map-actions">
              <a className="map-control" href={mapUrl} target="_blank" rel="noopener noreferrer">{copy.openMap} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function App() {
  const [locale, setLocale] = useState(loadLocale);
  const t = messages[locale];
  const showEnglishLabels = locale !== 'en';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
  }, [locale, t]);

  function selectLanguage(nextLocale) {
    setLocale(nextLocale);
    persistLocale(nextLocale);
  }

  return <><a href="#main" className="skip-link">{t.skip}</a><Header t={t} locale={locale} onChange={selectLanguage} /><main id="main"><Hero t={t} locale={locale} /><Technology t={t} showEnglishLabels={showEnglishLabels} /><CaseStudies t={t} showEnglishLabels={showEnglishLabels} /><Contact t={t} locale={locale} showEnglishLabels={showEnglishLabels} /></main><About t={t} /></>;
}
