// src/components/sam-va-lentin/SamRulesTabs.jsx
import { useState } from 'react';
import Modal from '../Modal';
import PdfCanvasViewer from '../PdfCanvasViewer';

export default function SamRulesTabs({ t, rulesPdfUrl, lang }) {
  const [activeTab, setActiveTab] = useState('ficha');
  const [isPdfOpen, setIsPdfOpen] = useState(false);

  const activeSection = t.rulesSections.find((sec) => sec.id === activeTab);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ fontSize: '1.1rem', margin: 0 }}>{t.rulesHeaderTitle}</h2>
          <button type="button" className="btn btn-primary btn-small" onClick={() => setIsPdfOpen(true)}>
            📄 {t.rulesOpenPdfBtn}
          </button>
        </div>

        {/* Subpestañas estilo Lobelia para evitar scroll infinito */}
        <div className="subtabs-container hide-scrollbar">
          <button
            type="button"
            className={`btn btn-small subtab-button ${activeTab === 'ficha' ? 'btn-primary' : ''}`}
            onClick={() => setActiveTab('ficha')}
          >
            {t.rulesLiteralHeading}
          </button>
          {t.rulesSections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`btn btn-small subtab-button ${activeTab === sec.id ? 'btn-primary' : ''}`}
              onClick={() => setActiveTab(sec.id)}
            >
              {sec.tab}
            </button>
          ))}
        </div>

        {/* Contenido 100% literal */}
        {activeTab === 'ficha' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', lineHeight: 1.55 }}>
            {t.rulesMetaLines.map((line, idx) => (
              <p key={idx} style={{ margin: 0, color: 'var(--text-primary)' }}>
                {line.label && <strong style={{ color: 'var(--gold-primary)' }}>{line.label} </strong>}
                {line.value}
              </p>
            ))}
          </div>
        ) : activeSection ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', lineHeight: 1.6 }}>
            <h3 style={{ fontSize: '1rem', margin: 0 }}>{activeSection.title}</h3>
            {activeSection.paragraphs.map((p, idx) => (
              <p key={idx} style={{ margin: 0, color: 'var(--text-primary)' }}>
                {p}
              </p>
            ))}
          </div>
        ) : null}
      </div>

      <Modal
        isOpen={isPdfOpen}
        onClose={() => setIsPdfOpen(false)}
        title={t.rulesHeaderTitle}
        size="large"
      >
        <div className="pdf-modal-container">
          <PdfCanvasViewer url={rulesPdfUrl} lang={lang === 'en' ? 'en' : 'es'} />
        </div>
      </Modal>
    </div>
  );
}
