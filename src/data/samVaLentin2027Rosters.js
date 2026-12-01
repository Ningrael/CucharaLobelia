// src/data/samVaLentin2027Rosters.js
// Estructura oficial de las 22 plazas: 10 Luz + 10 Oscuridad + 2 Parejas Comodín.
// Cuando se cierren las listas (30 de enero de 2027), basta con rellenar
// teamName, players, armyList, points, models e imageUrl en cada hueco.

function createEmptySlots(prefix, alignment, count) {
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${prefix}-${num}`,
      slotNumber: idx + 1,
      alignment, // 'luz' | 'oscuridad' | 'comodin'
      status: 'open', // 'open' | 'published'
      teamName: '',
      players: [],
      armyList: '',
      points: null,
      models: null,
      imageUrl: '',
      altImageUrl: '' // Opcional por si un comodín aporta lista de Luz y de Oscuridad
    };
  });
}

export const SAM_2027_ROSTERS = [
  ...createEmptySlots('luz', 'luz', 10),
  ...createEmptySlots('osc', 'oscuridad', 10),
  ...createEmptySlots('com', 'comodin', 2)
];

export function filterSamRosters(rosters, alignmentFilter, searchTerm) {
  const term = (searchTerm || '').trim().toLowerCase();
  return rosters.filter((item) => {
    if (alignmentFilter !== 'all' && item.alignment !== alignmentFilter) {
      return false;
    }
    if (!term) return true;
    const haystack = [
      item.teamName,
      item.armyList,
      ...(item.players || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(term);
  });
}
