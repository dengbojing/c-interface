import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { loadLocale, messages } from './i18n.js';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';
import './styles.css';
import './room.css';
import './refinement.css';

function mount() {
  const locale = loadLocale();
  if (!locale) return; // Navigating to the requested language.
  const root = document.getElementById('root');
  const app = <React.StrictMode><App locale={locale} /></React.StrictMode>;
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    // Vite's development server serves the unrendered template.
    document.documentElement.lang = locale;
    document.title = messages[locale].metaTitle;
    createRoot(root).render(app);
  }
}

mount();
