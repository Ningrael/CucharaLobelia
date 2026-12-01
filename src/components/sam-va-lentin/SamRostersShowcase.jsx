// src/components/sam-va-lentin/SamRostersShowcase.jsx
import { useState } from 'react';
import Modal from '../Modal';
import PdfCanvasViewer from '../PdfCanvasViewer';
import { SAM_2027_LUZ, SAM_2027_OSCURIDAD, SAM_2027_COMODINES } from '../../data/samVaLentin2027Rosters';

function RosterRow({ item, t, onSelect }) {
  const num = String(item.slotNumber).padStart(2, '0');
  const label = item.teamName || t.slotEmptyTitle;

  return (
    <button
      type="button"
      className={`sam-compact-row ${item.alignment}`}
      onClick={() => onSelect(item)}
    >
      <span className="sam-compact-num">#{num}</span>
      <span className="sam-compact-name">{label}</span>
    </button>
  );
}

export default function SamRostersShowcase({ t, lang }) {
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');

  const modalTitle = selectedTeam
    ? selectedTeam.teamName || `${t.slotEmptyTitle} #${String(selectedTeam.slotNumber).padStart(2, '0')}`
    : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.05rem', margin: '0 0 2px' }}>{t.rostersTitle}</h2>
        <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0 }}>{t.rostersSubtitle}</p>
      </div>

      {/* 10 Rectángulos de 1 renglón LUZ (izq) vs 10 OSCURIDAD (der) */}
      <div className="sam-versus-columns">
        <div>
          <div className="sam-column-header luz">{t.colLuz}</div>
          <div className="sam-rows-stack">
            {SAM_2027_LUZ.map((item) => (
              <RosterRow key={item.id} item={item} t={t} onSelect={setSelectedTeam} />
            ))}
          </div>
        </div>

        <div>
          <div className="sam-column-header oscuridad">{t.colOscuridad}</div>
          <div className="sam-rows-stack">
            {SAM_2027_OSCURIDAD.map((item) => (
              <RosterRow key={item.id} item={item} t={t} onSelect={setSelectedTeam} />
            ))}
          </div>
        </div>
      </div>

      {/* 2 Parejas Comodín */}
      <div>
        <div className="sam-column-header" style={{ color: 'var(--gold-primary)', background: 'rgba(203,161,53,0.1)', border: 'var(--border-gold)', marginBottom: '6px' }}>
          {t.colComodin} · <span style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{t.comodinDesc}</span>
        </div>
        <div className="sam-comodin-grid">
          {SAM_2027_COMODINES.map((item) => (
            <RosterRow key={item.id} item={item} t={t} onSelect={setSelectedTeam} />
          ))}
        </div>
      </div>

      {/* Modal con miembros y Ver Lista (PDF) */}
      <Modal isOpen={Boolean(selectedTeam)} onClose={() => setSelectedTeam(null)} title={modalTitle}>
        {selectedTeam && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '10px', border: 'var(--border-glass)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)', marginBottom: '4px' }}>
                {t.modalMembersLabel}
              </div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                {selectedTeam.players?.length ? selectedTeam.players.join(' & ') : t.slotPendingMembers}
              </div>
            </div>

            {selectedTeam.armyList && (
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '10px', border: 'var(--border-glass)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)', marginBottom: '4px' }}>
                  {t.modalFactionLabel}
                </div>
                <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{selectedTeam.armyList}</div>
              </div>
            )}

            {selectedTeam.pdfUrl ? (
              <button type="button" className="btn btn-primary" onClick={() => setPdfUrl(selectedTeam.pdfUrl)}>
                {t.modalViewPdfBtn}
              </button>
            ) : (
              <button type="button" className="btn" disabled style={{ opacity: 0.65, cursor: 'not-allowed' }}>
                {t.modalPdfPendingBtn}
              </button>
            )}
          </div>
        )}
      </Modal>

      <Modal isOpen={Boolean(pdfUrl)} onClose={() => setPdfUrl('')} title={modalTitle} size="large" zIndex={1100}>
        {pdfUrl && (
          <div className="pdf-modal-container">
            <PdfCanvasViewer url={pdfUrl} lang={lang === 'en' ? 'en' : 'es'} />
          </div>
        )}
      </Modal>
    </div>
  );
}
