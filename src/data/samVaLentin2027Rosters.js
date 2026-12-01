// src/data/samVaLentin2027Rosters.js
// Estructura oficial de las 22 plazas: 10 Luz (izq) + 10 Oscuridad (der) + 2 Parejas Comodín.
// Cuando se reciban las listas tras el 30 de enero de 2027, rellenar teamName, players, armyList y pdfUrl.

function createSlots(prefix, alignment, count) {
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${prefix}-${num}`,
      slotNumber: idx + 1,
      alignment, // 'luz' | 'oscuridad' | 'comodin'
      teamName: '',
      players: [], // ej. ['Jugador 1', 'Jugador 2']
      armyList: '', // ej. 'Kingdom of Rohan'
      pdfUrl: '' // ej. '/CucharaLobelia/pdfs/sam-va-lentin-2027/equipo.pdf'
    };
  });
}

export const SAM_2027_LUZ = createSlots('luz', 'luz', 10);
export const SAM_2027_OSCURIDAD = createSlots('osc', 'oscuridad', 10);
export const SAM_2027_COMODINES = createSlots('com', 'comodin', 2);
