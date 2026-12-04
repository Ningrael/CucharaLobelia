// src/data/samVaLentin2027Rosters.js
// Estructura oficial de las 22 plazas: 10 Luz (izq) + 10 Oscuridad (der) + 2 Parejas Comodín.
// Cuando se reciban las listas tras el 30 de enero de 2027, rellenar players, armyList y pdfUrl.

function createSlots(prefix, alignment, count, presetTeams = {}) {
  return Array.from({ length: count }, (_, idx) => {
    const slotNumber = idx + 1;
    const num = String(slotNumber).padStart(2, '0');
    const preset = presetTeams[slotNumber] || {};
    return {
      id: `${prefix}-${num}`,
      slotNumber,
      alignment, // 'luz' | 'oscuridad' | 'comodin'
      teamName: preset.teamName || '',
      players: preset.players || [],
      armyList: preset.armyList || '',
      pdfUrl: preset.pdfUrl || ''
    };
  });
}

export const SAM_2027_LUZ = createSlots('luz', 'luz', 10, {
  1: { teamName: 'EnanosPeroAltos' },
  2: { teamName: 'El-lerdin y Gil-pollas' },
  3: { teamName: 'Lleida Hobbits 2' },
  4: { teamName: 'Tessen 1' }
});

export const SAM_2027_OSCURIDAD = createSlots('osc', 'oscuridad', 10, {
  1: { teamName: 'Casa herrero' },
  2: { teamName: 'Lleida Hobbits' },
  3: { teamName: 'Los rossos' }
});

export const SAM_2027_COMODINES = createSlots('com', 'comodin', 2, {
  1: { teamName: 'victORI for victory' }
});
