// src/components/sam-va-lentin/SamRulesTabs.jsx
import { useState, useEffect } from 'react';
import Modal from '../Modal';
import PdfCanvasViewer from '../PdfCanvasViewer';
import { decodeBizumPhone } from '../../data/samVaLentin2027.i18n';

export default function SamRulesTabs({ t, rulesPdfUrl, lang }) {
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const [revealedPhone, setRevealedPhone] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [showFloatBtn, setShowFloatBtn] = useState(false);

  const handleCopyPhone = async () => {
    const phone = decodeBizumPhone().replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch (_) {
      setCopiedPhone(false);
    }
  };

  useEffect(() => {
    const onScroll = () => setShowFloatBtn(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
      {/* Cabecera e Índice Rápido */}
      <div id="rules-index" className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ fontSize: '1.08rem', margin: 0 }}>{t.rulesHeaderTitle}</h2>
          <button type="button" className="btn btn-primary btn-small" onClick={() => setIsPdfOpen(true)}>
            📄 {t.rulesOpenPdfBtn}
          </button>
        </div>

        <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-title)' }}>
          {t.rulesIndexTitle}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {t.rulesSections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className="btn btn-small"
              style={{ minHeight: '30px', padding: '4px 10px', fontSize: '0.72rem' }}
              onClick={() => scrollToSection(`rule-${sec.id}`)}
            >
              {sec.tab}
            </button>
          ))}
        </div>
      </div>

      {/* Documento continuo 100% literal */}
      <article className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem', lineHeight: 1.6 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderBottom: '1px solid rgba(203,161,53,0.2)', paddingBottom: '12px' }}>
          {t.rulesMetaLines.map((line, idx) => (
            <div key={idx} style={{ color: 'var(--text-primary)' }}>
              {line.label && <strong style={{ color: 'var(--gold-primary)' }}>{line.label} </strong>}
              <span>{line.value}</span>
              {line.hasBizumReveal && (
                <span style={{ marginLeft: '8px' }}>
                  {!revealedPhone ? (
                    <button
                      type="button"
                      className="btn btn-small"
                      style={{ minHeight: '26px', padding: '2px 8px', fontSize: '0.72rem' }}
                      onClick={() => setRevealedPhone(decodeBizumPhone())}
                    >
                      {t.revealPhoneBtn}
                    </button>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <strong style={{ color: 'var(--gold-hover)' }}>{revealedPhone}</strong>
                      <button
                        type="button"
                        className="btn btn-small"
                        style={{ minHeight: '26px', padding: '2px 8px', fontSize: '0.72rem' }}
                        onClick={handleCopyPhone}
                      >
                        📋 {copiedPhone ? t.copiedPhoneMsg : t.copyPhoneBtn}
                      </button>
                    </span>
                  )}
                </span>
              )}
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: '1rem', margin: 0 }}>{t.rulesLiteralHeading}</h3>

        {t.rulesSections.map((sec) => (
          <section key={sec.id} id={`rule-${sec.id}`} style={{ scrollMarginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{ fontSize: '0.96rem', color: 'var(--gold-primary)', margin: 0 }}>{sec.title}</h4>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} style={{ margin: 0, color: 'var(--text-primary)' }}>
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>

      {/* Botón flotante para volver al índice */}
      {showFloatBtn && (
        <button
          type="button"
          className="btn btn-primary btn-small sam-float-index-btn"
          onClick={() => scrollToSection('rules-index')}
        >
          {t.rulesBackToIndex}
        </button>
      )}

      <Modal isOpen={isPdfOpen} onClose={() => setIsPdfOpen(false)} title={t.rulesHeaderTitle} size="large">
        <div className="pdf-modal-container">
          <PdfCanvasViewer url={rulesPdfUrl} lang={lang === 'en' ? 'en' : 'es'} />
        </div>
      </Modal>
    </div>
  );
}
