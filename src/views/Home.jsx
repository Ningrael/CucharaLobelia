import HitsDisplay from '../components/HitsDisplay';
import AiRulesWidget from '../components/AiRulesWidget';

export default function Home({ setView, onOpenAbout, onOpenLegal, onOpenBugReport, onShareApp, lang, translations, user, profile, onOpenAuthModal }) {
  const t = translations[lang] || translations['es'];
  const showSamBanner = new Date() <= new Date('2027-02-22T00:00:00+01:00');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', width: '100%' }}>
      {/* Banner Publicitario Compacto de Evento Externo: 3º Torneo Sam Va Lentín 2027 */}
      {showSamBanner && (
        <a
          href="/CucharaLobelia/sam-va-lentin"
          style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: '14px',
            textDecoration: 'none',
            background: 'linear-gradient(125deg, rgba(82, 22, 22, 0.72) 0%, rgba(44, 30, 14, 0.9) 55%, rgba(18, 16, 12, 0.96) 100%)',
            border: '1px solid rgba(224, 179, 65, 0.65)',
            boxShadow: '0 4px 18px rgba(0, 0, 0, 0.45)',
            gap: '10px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
            <img
              src="/CucharaLobelia/sam-va-lentin-2027/sam-badge.png"
              alt="Sam Va Lentín 2027"
              style={{
                width: '46px',
                height: '46px',
                objectFit: 'contain',
                flexShrink: 0,
                padding: '3px',
                borderRadius: '10px',
                background: 'rgba(0, 0, 0, 0.35)',
                border: '1px solid rgba(224, 179, 65, 0.4)'
              }}
            />
            <div style={{ minWidth: 0 }}>
              <span style={{
                display: 'inline-block',
                fontSize: '0.62rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#fff',
                background: '#b71c1c',
                padding: '2px 7px',
                borderRadius: '999px',
                marginBottom: '4px'
              }}>
                {lang === 'es' ? 'EVENTO INVITADO · BARCELONA' : 'FEATURED EVENT · BARCELONA'}
              </span>
              <h4 style={{ margin: 0, fontSize: '0.9rem', color: '#f6e29b', fontFamily: 'var(--font-title)', lineHeight: 1.2 }}>
                {lang === 'es' ? '3º Torneo de Parejas Sam Va Lentín' : '3rd Sam Va Lentín Doubles'}
              </h4>
              <span style={{ fontSize: '0.73rem', color: '#e2d4b7', display: 'block', marginTop: '2px' }}>
                {lang === 'es'
                  ? '21 Feb 2027 · 20 parejas · 2×400 pts'
                  : 'Feb 21, 2027 · 20 teams · 2×400 pts'}
              </span>
            </div>
          </div>

          <span style={{
            flexShrink: 0,
            fontSize: '0.72rem',
            fontWeight: 700,
            fontFamily: 'var(--font-title)',
            color: '#14100a',
            background: 'var(--gold-primary)',
            padding: '7px 10px',
            borderRadius: '9px',
            whiteSpace: 'nowrap'
          }}>
            {lang === 'es' ? 'Ver info ↗' : 'Details ↗'}
          </span>
        </a>
      )}

      {/* Selector Rápido Compacto de Secciones (Misiones & Liga) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', width: '100%' }}>
        {/* Banner Compacto: Misiones */}
        <div
          onClick={() => setView('missions')}
          className="hero-card-highlight"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderRadius: '16px',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(22, 38, 25, 0.85) 0%, rgba(12, 20, 14, 0.95) 100%)',
            border: '1px solid rgba(203, 161, 53, 0.4)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 0 6px var(--gold-glow))' }}>⚔️</span>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)', letterSpacing: '0.5px' }}>
                {t.missions || 'Misiones Matched Play'}
              </h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Escenarios oficiales y emparejamientos' : 'Official scenarios & pairings'}
              </span>
            </div>
          </div>
          <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', fontWeight: 'bold', paddingLeft: '8px' }}>➔</span>
        </div>

        {/* Banner Compacto: Liga */}
        <div
          onClick={() => setView('league')}
          className="hero-card-highlight"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderRadius: '16px',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(35, 26, 16, 0.85) 0%, rgba(18, 14, 10, 0.95) 100%)',
            border: '1px solid rgba(203, 161, 53, 0.4)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 0 6px rgba(236, 210, 121, 0.4))' }}>🏆</span>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)', letterSpacing: '0.5px' }}>
                {lang === 'es' ? 'Liga & Torneos' : 'League & Tournaments'}
              </h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Clasificación, inscripciones y resultados' : 'Standings, sign-ups & battle logs'}
              </span>
            </div>
          </div>
          <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', fontWeight: 'bold', paddingLeft: '8px' }}>➔</span>
        </div>
      </div>

      {/* 2. Cuadro Principal de IA - Sabio de Reglas MESBG */}
      <AiRulesWidget
        user={user}
        profile={profile}
        lang={lang}
        onOpenAuthModal={onOpenAuthModal}
      />

      {/* Selector Secundario Compacto (Calculadora & Eventos) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', width: '100%' }}>
        {/* Banner Compacto: Calculadora */}
        <div
          onClick={() => setView('calculator')}
          className="hero-card-highlight"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderRadius: '16px',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(20, 28, 38, 0.85) 0%, rgba(10, 14, 20, 0.95) 100%)',
            border: '1px solid rgba(203, 161, 53, 0.4)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 0 6px rgba(100, 180, 255, 0.3))' }}>📊</span>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)', letterSpacing: '0.5px' }}>
                {lang === 'es' ? 'Calculadora de Dados' : 'Dice Calculator'}
              </h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Probabilidades de combate y disparo' : 'Combat & shooting odds'}
              </span>
            </div>
          </div>
          <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', fontWeight: 'bold', paddingLeft: '8px' }}>➔</span>
        </div>

        {/* Banner Compacto: Eventos */}
        <div
          onClick={() => setView('calendar')}
          className="hero-card-highlight"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderRadius: '16px',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(32, 20, 35, 0.85) 0%, rgba(16, 10, 20, 0.95) 100%)',
            border: '1px solid rgba(203, 161, 53, 0.4)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 0 6px rgba(220, 150, 255, 0.3))' }}>📅</span>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)', letterSpacing: '0.5px' }}>
                {lang === 'es' ? 'Eventos & Torneos' : 'Events & Calendar'}
              </h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {lang === 'es' ? 'Calendario de torneos y quedadas' : 'Community tournaments & meetups'}
              </span>
            </div>
          </div>
          <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', fontWeight: 'bold', paddingLeft: '8px' }}>➔</span>
        </div>
      </div>

      {/* Botón Compartir App con la Comunidad */}
      {onShareApp && (
        <button
          type="button"
          onClick={onShareApp}
          className="btn btn-secondary"
          style={{
            width: '100%',
            padding: '12px 18px',
            borderRadius: '14px',
            fontSize: '0.88rem',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            background: 'linear-gradient(135deg, rgba(203, 161, 53, 0.12), rgba(0,0,0,0.3))',
            borderColor: 'rgba(203, 161, 53, 0.35)',
            color: 'var(--gold-primary)',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
          </svg>
          <span>{lang === 'es' ? 'Compartir La Cuchara de Lobelia con tu grupo' : 'Share La Cuchara de Lobelia with your group'}</span>
        </button>
      )}

      {/* Footer: Fila Superior (Visitas & Bug Report) + Fila Inferior (Acerca de & Legal) */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '12px', 
          marginTop: '10px', 
          paddingBottom: '24px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '20px'
        }}
      >
        {/* Fila 1: Contador de Visitas + Reportar Bug (Más grandes y destacados) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <HitsDisplay lang={lang} />

          {onOpenBugReport && (
            <button 
              type="button"
              className="btn btn-secondary" 
              onClick={onOpenBugReport}
              style={{
                fontSize: '0.84rem',
                fontWeight: '600',
                padding: '6px 14px',
                borderRadius: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255,255,255,0.04)',
                borderColor: 'rgba(255,255,255,0.12)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'var(--gold-primary)';
                e.currentTarget.style.color = 'var(--gold-primary)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <span>🐛</span>
              <span>{lang === 'es' ? 'Reportar un bug' : 'Report a bug'}</span>
            </button>
          )}
        </div>

        {/* Fila 2: Acerca de & Aviso Legal (Más pequeños y discretos abajo) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '2px' }}>
          <button 
            type="button"
            className="btn btn-small" 
            onClick={onOpenAbout}
            style={{ background: 'transparent', border: 'none', boxShadow: 'none', color: 'var(--text-muted)', fontSize: '0.72rem', cursor: 'pointer', padding: '2px 6px' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            {t.about}
          </button>
          <span style={{ color: 'rgba(255,255,255,0.12)', fontSize: '0.7rem' }}>•</span>
          <button 
            type="button"
            className="btn btn-small" 
            onClick={onOpenLegal}
            style={{ background: 'transparent', border: 'none', boxShadow: 'none', color: 'var(--text-muted)', fontSize: '0.72rem', cursor: 'pointer', padding: '2px 6px' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            {lang === 'es' ? 'Aviso Legal, Privacidad & Cookies' : 'Legal Notice, Privacy & Cookies'}
          </button>
        </div>
      </div>
    </div>
  );
}
