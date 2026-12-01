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
  const [section, setSection] = useState('home'); // 'home' | 'rosters' | 'rules' | 'signup' | 'doubles'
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

  const navigateTo = (nextSection) => {
    setSection(nextSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: t.nav.home, icon: '🏠' },
    { id: 'signup', label: t.nav.signup, icon: '📝' },
    { id: 'rules', label: t.nav.rules, icon: '📜' },
    { id: 'doubles', label: t.nav.doubles, icon: '⚔️' },
    { id: 'rosters', label: t.nav.rosters, icon: '🛡️' }
  ];

  return (
    <div className="sam-theme-bg">
      <div className="app-container">
        <header className="app-header">
          <div className="sam-header-brand" onClick={() => navigateTo('home')}>
            <img src={`${BASE}/tessen-logo.png`} alt="Asociación Tessen" />
            <span className="sam-header-brand-text">{t.organizerBadge}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <a
              href="/CucharaLobelia/"
              className="btn btn-primary btn-small"
              style={{ minHeight: '30px', padding: '4px 10px', fontSize: '0.72rem', whiteSpace: 'nowrap' }}
            >
              🥄 {t.backToAppBtn}
            </a>

            <div className="sam-lang-pills" role="group" aria-label="Idioma">
              {[
                { code: 'es', label: 'ES' },
                { code: 'ca', label: 'CAT' },
                { code: 'en', label: 'EN' }
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`sam-lang-pill ${lang === item.code ? 'active' : ''}`}
                  onClick={() => setLang(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </header>

      <main role="main">
        {section === 'home' && <SamHeroSection t={t} onNavigate={navigateTo} />}
        {section === 'rosters' && <SamRostersShowcase t={t} lang={lang} />}
        {section === 'rules' && <SamRulesTabs t={t} rulesPdfUrl={SAM_EVENT_CONFIG.rulesPdfUrl} lang={lang} />}
        {section === 'signup' && <SamVenueAndSignup t={t} config={SAM_EVENT_CONFIG} />}
        {section === 'doubles' && <SamDoublesInfographics t={t} scenariosUrl={SAM_EVENT_CONFIG.scenariosUrl} />}
      </main>

      <nav className="mobile-navbar" role="navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`navbar-item ${section === item.id ? 'active' : ''}`}
            onClick={() => navigateTo(item.id)}
          >
            <span style={{ fontSize: '1.15rem', lineHeight: 1 }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      </div>
    </div>
  );
}
