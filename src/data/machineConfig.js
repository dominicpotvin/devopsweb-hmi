/**
 * machineConfig.js
 *
 * Source unique de vérité pour TOUS les composants de la machine.
 * Chaque composant a : id, label, type, seuils, couleurs, valeurs simulées.
 *
 * Pour ajouter un composant :
 *  1. Ajouter une entrée dans COMPONENTS
 *  2. L'identifier dans le SVG de CncDiagram.jsx
 *  3. C'est tout.
 */

// ─── Couleurs par état (partagées) ────────────────────────────────────────────
export const STATE_COLORS = {
  ok:    { bodyFill: '#21262d', bodyStroke: '#30363d', led: '#3fb950', labelColor: '#8b949e' },
  warn:  { bodyFill: '#2d1b00', bodyStroke: '#9e6a03', led: '#d29922', labelColor: '#d29922' },
  fault: { bodyFill: '#2d0a0a', bodyStroke: '#da3633', led: '#f85149', labelColor: '#f85149' },
}

export const STATE_LABELS = { ok: 'NORMAL', warn: 'WARNING', fault: 'FAULT' }

// ─── Définition des composants ────────────────────────────────────────────────
export const COMPONENTS = {

  // ── Moteur broche ──────────────────────────────────────────────────────────
  'MTR-01': {
    id:    'MTR-01',
    label: 'Broche',
    type:  'motor',
    sparkMetric: 'temp',
    thresholds: {
      temp:    { warn: 70,  fault: 95  },
      current: { warn: 6.0, fault: 8.5 },
      vib:     { warn: 2.0, fault: 5.0 },
      speed:   { warnLow: 10000 },
    },
    metrics: [
      { key: 'speed',   label: 'Vitesse',     unit: 'rpm',  decimals: 0, fmt: (v) => v.toLocaleString('fr-CA') },
      { key: 'temp',    label: 'Température', unit: '°C',   decimals: 0, fmt: (v) => String(v) },
      { key: 'current', label: 'Courant',     unit: 'A',    decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'vib',     label: 'Vibration',   unit: 'mm/s', decimals: 1, fmt: (v) => v.toFixed(1) },
    ],
    simulate: {
      ok:    { speed: () => 12400 + Math.floor(Math.random()*150), temp: () => 40 + Math.floor(Math.random()*5),  current: () => parseFloat((4.0+Math.random()*0.4).toFixed(1)), vib: () => parseFloat((0.7+Math.random()*0.3).toFixed(1)) },
      warn:  { speed: () => 11000 + Math.floor(Math.random()*500), temp: () => 73 + Math.floor(Math.random()*8),  current: () => parseFloat((6.5+Math.random()*0.6).toFixed(1)), vib: () => parseFloat((2.1+Math.random()*0.6).toFixed(1)) },
      fault: { speed: () => 0,                                     temp: () => 100 + Math.floor(Math.random()*8), current: () => 0,                                               vib: () => parseFloat((7.5+Math.random()*1.5).toFixed(1)) },
    },
    logMessages: {
      ok:    'MTR-01 — retour en état normal',
      warn:  'MTR-01 — température / vibration hors seuil',
      fault: 'MTR-01 — défaut critique, broche arrêtée',
    },
  },

  // ── Convoyeur entrée ───────────────────────────────────────────────────────
  'CONV-IN': {
    id:    'CONV-IN',
    label: 'Convoyeur entrée',
    type:  'conveyor',
    sparkMetric: 'temp',
    thresholds: {
      speed:    { warnLow: 5  },
      current:  { warn: 3.5, fault: 5.0 },
      temp:     { warn: 60,  fault: 80  },
    },
    metrics: [
      { key: 'speed',   label: 'Vitesse bande', unit: 'm/min', decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'current', label: 'Courant moteur',unit: 'A',     decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'temp',    label: 'Température',   unit: '°C',    decimals: 0, fmt: (v) => String(v) },
      { key: 'load',    label: 'Charge',        unit: '%',     decimals: 0, fmt: (v) => String(v) },
    ],
    simulate: {
      ok:    { speed: () => parseFloat((8+Math.random()*2).toFixed(1)),   current: () => parseFloat((2.1+Math.random()*0.4).toFixed(1)), temp: () => 35+Math.floor(Math.random()*5),  load: () => 60+Math.floor(Math.random()*15) },
      warn:  { speed: () => parseFloat((3+Math.random()*2).toFixed(1)),   current: () => parseFloat((3.8+Math.random()*0.4).toFixed(1)), temp: () => 62+Math.floor(Math.random()*8),  load: () => 85+Math.floor(Math.random()*10) },
      fault: { speed: () => 0,                                            current: () => 0,                                              temp: () => 82+Math.floor(Math.random()*5),  load: () => 0 },
    },
    logMessages: {
      ok:    'CONV-IN — reprise normale de l\'alimentation',
      warn:  'CONV-IN — vitesse bande réduite, surcharge détectée',
      fault: 'CONV-IN — arrêt convoyeur, défaut moteur',
    },
  },
}

// ─── Helper : évaluer les seuils ──────────────────────────────────────────────
export function getMetricColor(componentId, metricKey, value, componentsConfig = COMPONENTS) {
  const comp = componentsConfig[componentId]
  if (!comp) return '#e6edf3'
  const t = comp.thresholds[metricKey]
  if (!t) return '#e6edf3'
  if (t.fault !== undefined && value >= t.fault) return '#f85149'
  if (t.warn  !== undefined && value >= t.warn)  return '#d29922'
  if (t.warnLow !== undefined && value < t.warnLow && value > 0) return '#d29922'
  return '#e6edf3'
}