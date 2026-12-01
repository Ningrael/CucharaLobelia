// src/views/SamVaLentinView.jsx
import { useState, useEffect } from 'react';
import { SAM_EVENT_CONFIG, SAM_TRANSLATIONS } from '../data/samVaLentin2027.i18n';
import SamHeroSection from '../components/sam-va-lentin/SamHeroSection';
import SamVenueAndSignup from '../components/sam-va-lentin/SamVenueAndSignup';
import SamRulesTabs from '../components/sam-va-lentin/SamRulesTabs';
import SamDoublesInfographics from '../components/sam-va-lentin/SamDoublesInfographics';
import SamRostersShowcase from '../components/sam-va-lentin/SamRostersShowcase';
import '../components/sam-va-lentin/samVaLentin.css';

const BASE = '/CucharaLobelia/sam-va-lentin-2027';

export default function SamVaLentinView() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('sam_valentin_lang');
      if (saved === 'es' || saved === 'ca' || saved === 'en') return saved;
    } catch (_) {}
    return 'es';
  });

  const t = SAM_TRANSLATIONS[lang] || SAM_TRANSLATIONS.es;

  useEffect(() => {
    document.title = t.metaTitle;
    try {
      localStorage.setItem('sam_valentin_lang', lang);
    } catch (_) {}
  }, [lang, t.metaTitle]);

  return (
    <div className="sam-page">
      <header className="sam-topbar">
        <div className="sam-topbar-inner">
          <div className="sam-brand">
            <img src={`${BASE}/tessen-logo.png`} alt="Asociación Tessen" />
            <span className="sam-brand-text">{t.organizerBadge}</span>
          </div>

          <div className="sam-lang-switch" role="group" aria-label="Idioma">
            {[
              { code: 'es', label: 'ES' },
              { code: 'ca', label: 'CAT' },
              { code: 'en', label: 'EN' }
            ].map((item) => (
              <button
                key={item.code}
                type="button"
                className={`sam-lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => setLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <nav className="sam-quicknav" aria-label="Secciones del torneo">
          <a href="#sam-info">{t.nav.info}</a>
          <a href="#sam-signup">{t.nav.signup}</a>
          <a href="#sam-rules">{t.nav.rules}</a>
          <a href="#sam-doubles">{t.nav.doubles}</a>
          <a href="#sam-rosters">{t.nav.rosters}</a>
        </nav>
      </header>

      <main className="sam-main">
        <SamHeroSection t={t} onPrintPdf={() => window.print()} />
        <SamVenueAndSignup t={t} config={SAM_EVENT_CONFIG} />
        <SamRulesTabs t={t} scenariosUrl={SAM_EVENT_CONFIG.scenariosUrl} />
        <SamDoublesInfographics t={t} />
        <SamRostersShowcase t={t} />
      </main>

      <footer className="sam-footer">{t.footerText}</footer>
    </div>
  );
}
