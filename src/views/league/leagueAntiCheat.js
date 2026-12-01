// src/views/league/leagueAntiCheat.js

export const SUPERADMIN_UID = 'xXhjkWRjh0hVBjcYr2qAAFRvGL82';

export function isPlayerDocAdmin(docId, playerData, adminUsernames = []) {
  if (!playerData) return docId === SUPERADMIN_UID;
  return (
    docId === SUPERADMIN_UID ||
    playerData.isAdmin === true ||
    playerData.isSuperAdmin === true ||
    adminUsernames.includes((playerData.username || '').toLowerCase())
  );
}

/**
 * Fusiona ligas creadas desde los documentos de jugadores impidiendo que una cuenta
 * sin privilegios sobrescriba una liga ya registrada por un administrador.
 */
export function mergeSafeCreatedLeagues(targetLeagues, docId, playerData, adminUsernames = []) {
  if (!playerData?.createdLeagues || typeof playerData.createdLeagues !== 'object') return;
  const isDocAdmin = isPlayerDocAdmin(docId, playerData, adminUsernames);

  Object.entries(playerData.createdLeagues).forEach(([leagueId, leagueObj]) => {
    const existing = targetLeagues[leagueId];
    if (!existing || isDocAdmin || existing.creatorUid === docId) {
      targetLeagues[leagueId] = { ...leagueObj, _ownerIsAdmin: isDocAdmin };
    }
  });
}

/**
 * Valida si un reporte de partida almacenado dentro de players/{docId} es legítimo.
 * Bloquea suplantación de identidad (reportedBy != docId salvo admin).
 */
export function isLegitimateProfileReport(docId, isDocAdmin, report) {
  if (!report || typeof report !== 'object') return false;
  if (isDocAdmin) return true;
  if (report.reportedBy && report.reportedBy !== docId) {
    return false;
  }
  return true;
}

/**
 * Valida si una verificación o rechazo de partida emitido por verifierUid es legítimo.
 * - Impide la autoverificación (verifierUid === match.reportedBy, salvo admin).
 * - Exige que el verificador sea uno de los dos participantes reales de la partida (o admin).
 */
export function isLegitimateMatchVerification(match, verif) {
  if (!match || !verif) return false;
  const verifierUid = verif._verifierUid;
  const isVerifierAdmin = verif._isVerifierAdmin === true;

  if (isVerifierAdmin) return true;
  if (!verifierUid) return false;

  // 1. Prohibido autoverificar el propio reporte
  if (match.reportedBy && verifierUid === match.reportedBy) {
    return false;
  }

  // 2. El verificador debe ser parte del enfrentamiento si los jugadores están definidos en el acta
  const participants = [match.player1, match.player2, match.p1, match.p2].filter(Boolean);
  if (participants.length > 0 && !participants.includes(verifierUid)) {
    return false;
  }

  return true;
}

/**
 * Definición histórica de respaldo para la Liga del Tessen en caso de ausencia en Firestore.
 */
export const LEGACY_TESSEN_LEAGUE_ID = 'liga_1780992431832';

export function buildRecoveredTessenLeague() {
  return {
    name: 'Liga del Tessen',
    status: 'active',
    registrationDeadline: '',
    location: 'Tessen',
    description: 'Liga oficial de la comunidad Tessen de MESBG.',
    rulesLink: '',
    creatorUid: SUPERADMIN_UID,
    creatorName: 'Matias Alejandro Sosa',
    totalRounds: 5,
    missions: ['Fog of War', 'Domination', 'Hold Ground', 'Destroy the Supplies', 'To the Death!'],
    playerStatuses: {
      FocJZZfHDIhnLiFV4RvtEcZOUZR2: 'approved',
      JFvFUa9QttTtem8QIwcDHcJ8Pz42: 'approved',
      ZUxeH7Z4opTJnJavFAzSdt9onHL2: 'approved',
      faPYn4R5eqPceO1KZ5vBLGHijZx2: 'approved',
      hgz5ODiI7UaMZ7493o3ukryBSRh2: 'approved',
      mMvhWt7WYBfU6oo2So8ncl28GBs1: 'approved',
      [SUPERADMIN_UID]: 'approved'
    },
    rounds: {
      '0': [
        { player1: SUPERADMIN_UID, player2: 'ZUxeH7Z4opTJnJavFAzSdt9onHL2' },
        { player1: 'FocJZZfHDIhnLiFV4RvtEcZOUZR2', player2: 'faPYn4R5eqPceO1KZ5vBLGHijZx2' },
        { player1: 'hgz5ODiI7UaMZ7493o3ukryBSRh2', player2: 'JFvFUa9QttTtem8QIwcDHcJ8Pz42' },
        { player1: 'mMvhWt7WYBfU6oo2So8ncl28GBs1', player2: 'BYE' }
      ],
      '1': [
        { player1: SUPERADMIN_UID, player2: 'faPYn4R5eqPceO1KZ5vBLGHijZx2' },
        { player1: 'ZUxeH7Z4opTJnJavFAzSdt9onHL2', player2: 'hgz5ODiI7UaMZ7493o3ukryBSRh2' },
        { player1: 'FocJZZfHDIhnLiFV4RvtEcZOUZR2', player2: 'mMvhWt7WYBfU6oo2So8ncl28GBs1' },
        { player1: 'JFvFUa9QttTtem8QIwcDHcJ8Pz42', player2: 'BYE' }
      ],
      '2': [
        { player1: SUPERADMIN_UID, player2: 'JFvFUa9QttTtem8QIwcDHcJ8Pz42' },
        { player1: 'ZUxeH7Z4opTJnJavFAzSdt9onHL2', player2: 'mMvhWt7WYBfU6oo2So8ncl28GBs1' },
        { player1: 'hgz5ODiI7UaMZ7493o3ukryBSRh2', player2: 'FocJZZfHDIhnLiFV4RvtEcZOUZR2' },
        { player1: 'faPYn4R5eqPceO1KZ5vBLGHijZx2', player2: 'BYE' }
      ],
      '3': [
        { player1: 'FocJZZfHDIhnLiFV4RvtEcZOUZR2', player2: 'mMvhWt7WYBfU6oo2So8ncl28GBs1' },
        { player1: SUPERADMIN_UID, player2: 'hgz5ODiI7UaMZ7493o3ukryBSRh2' },
        { player1: 'ZUxeH7Z4opTJnJavFAzSdt9onHL2', player2: 'JFvFUa9QttTtem8QIwcDHcJ8Pz42' },
        { player1: 'faPYn4R5eqPceO1KZ5vBLGHijZx2', player2: 'BYE' }
      ],
      '4': [
        { player1: 'FocJZZfHDIhnLiFV4RvtEcZOUZR2', player2: SUPERADMIN_UID },
        { player1: 'ZUxeH7Z4opTJnJavFAzSdt9onHL2', player2: 'faPYn4R5eqPceO1KZ5vBLGHijZx2' },
        { player1: 'hgz5ODiI7UaMZ7493o3ukryBSRh2', player2: 'mMvhWt7WYBfU6oo2So8ncl28GBs1' },
        { player1: 'JFvFUa9QttTtem8QIwcDHcJ8Pz42', player2: 'BYE' }
      ]
    }
  };
}
