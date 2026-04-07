/**
 * machine.js
 *
 * Configuration des composants et logique de simulation côté serveur.
 * Dans un vrai projet : remplacer les fonctions simulate par des
 * lectures OPC-UA, Modbus, MQTT ou API PLC.
 */

const COMPONENTS = {

  'MTR-01': {
    id:    'MTR-01',
    label: 'Broche',
    type:  'motor',
    simulate: {
      ok:    () => ({ speed: 12400 + rand(150), temp: 40 + rand(5),   current: round(4.0 + Math.random() * 0.4), vib: round(0.7 + Math.random() * 0.3) }),
      warn:  () => ({ speed: 11000 + rand(500), temp: 73 + rand(8),   current: round(6.5 + Math.random() * 0.6), vib: round(2.1 + Math.random() * 0.6) }),
      fault: () => ({ speed: 0,                 temp: 100 + rand(8),  current: 0,                                vib: round(7.5 + Math.random() * 1.5)  }),
    },
  },

  'CONV-IN': {
    id:    'CONV-IN',
    label: 'Convoyeur entrée',
    type:  'conveyor',
    simulate: {
      ok:    () => ({ speed: round(8 + Math.random() * 2),  current: round(2.1 + Math.random() * 0.4), temp: 35 + rand(5),  load: 60 + rand(15) }),
      warn:  () => ({ speed: round(3 + Math.random() * 2),  current: round(3.8 + Math.random() * 0.4), temp: 62 + rand(8),  load: 85 + rand(10) }),
      fault: () => ({ speed: 0,                              current: 0,                                temp: 82 + rand(5),  load: 0 }),
    },
  },
}

// ─── État courant de la machine (mutable par les commandes client) ────────────
const machineState = {
  'MTR-01':  'ok',
  'CONV-IN': 'ok',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function rand(n)  { return Math.floor(Math.random() * n) }
function round(v) { return parseFloat(v.toFixed(1)) }

// ─── Génère un snapshot complet de la machine ─────────────────────────────────
function getSnapshot() {
  const devices = {}
  for (const [id, comp] of Object.entries(COMPONENTS)) {
    const state = machineState[id]
    devices[id] = {
      id,
      state,
      metrics: comp.simulate[state](),
    }
  }
  return {
    type:      'snapshot',
    timestamp: new Date().toISOString(),
    devices,
  }
}

// ─── Changer l'état d'un composant (commande depuis le frontend) ───────────────
function setComponentState(deviceId, newState) {
  if (!COMPONENTS[deviceId])                          return { ok: false, error: `Composant inconnu: ${deviceId}` }
  if (!['ok', 'warn', 'fault'].includes(newState))    return { ok: false, error: `État invalide: ${newState}` }

  machineState[deviceId] = newState
  console.log(`[PLC] ${deviceId} → ${newState}`)
  return { ok: true }
}

module.exports = { getSnapshot, setComponentState, machineState }