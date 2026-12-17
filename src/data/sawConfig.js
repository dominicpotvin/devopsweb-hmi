/**
 * sawConfig.js — Configuration machine : Scie radiale + Feeder
 *
 * 4 composants surveillés :
 *  - SAW-MTR  : Moteur lame (vitesse, température, courant, vibration)
 *  - FEED-01  : Feeder automatique (cadence, pression, température)
 *  - CONV-IN  : Convoyeur entrée (vitesse, courant, température, charge)
 *  - CONV-OUT : Convoyeur sortie (vitesse, courant, température, charge)
 */

import { STATE_COLORS, STATE_LABELS } from './machineConfig'
export { STATE_COLORS, STATE_LABELS }

export const SAW_COMPONENTS = {

  // ── Moteur lame ────────────────────────────────────────────────────────────
  'SAW-MTR': {
    id:    'SAW-MTR',
    label: 'Moteur lame',
    type:  'saw',
    sparkMetric: 'temp',
    thresholds: {
      temp:    { warn: 65,  fault: 90  },
      current: { warn: 8.0, fault: 12.0 },
      vib:     { warn: 3.0, fault: 6.0 },
      speed:   { warnLow: 2500 },
    },
    metrics: [
      { key: 'speed',   label: 'Vitesse lame',  unit: 'rpm',  decimals: 0, fmt: (v) => v.toLocaleString('fr-CA') },
      { key: 'temp',    label: 'Température',    unit: '°C',   decimals: 0, fmt: (v) => String(v) },
      { key: 'current', label: 'Courant',        unit: 'A',    decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'vib',     label: 'Vibration',      unit: 'mm/s', decimals: 1, fmt: (v) => v.toFixed(1) },
    ],
    simulate: {
      ok:    { speed: () => 3200 + Math.floor(Math.random()*100),  temp: () => 38 + Math.floor(Math.random()*5),   current: () => parseFloat((5.5+Math.random()*0.5).toFixed(1)), vib: () => parseFloat((1.2+Math.random()*0.4).toFixed(1)) },
      warn:  { speed: () => 2600 + Math.floor(Math.random()*200),  temp: () => 68 + Math.floor(Math.random()*8),   current: () => parseFloat((8.5+Math.random()*0.8).toFixed(1)), vib: () => parseFloat((3.5+Math.random()*0.8).toFixed(1)) },
      fault: { speed: () => 0,                                     temp: () => 95 + Math.floor(Math.random()*8),   current: () => 0,                                               vib: () => parseFloat((8.0+Math.random()*2.0).toFixed(1)) },
    },
    logMessages: {
      ok:    'SAW-MTR — lame en rotation normale',
      warn:  'SAW-MTR — vibration/température hors seuil',
      fault: 'SAW-MTR — défaut critique, lame arrêtée',
    },
  },

  // ── Feeder automatique ─────────────────────────────────────────────────────
  'FEED-01': {
    id:    'FEED-01',
    label: 'Feeder',
    type:  'feeder',
    sparkMetric: 'pressure',
    thresholds: {
      rate:     { warnLow: 5 },
      pressure: { warn: 6.0, fault: 8.5 },
      temp:     { warn: 55,  fault: 75 },
    },
    metrics: [
      { key: 'rate',     label: 'Cadence',       unit: 'pc/min', decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'pressure', label: 'Pression clamp', unit: 'bar',   decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'temp',     label: 'Température',    unit: '°C',    decimals: 0, fmt: (v) => String(v) },
    ],
    simulate: {
      ok:    { rate: () => parseFloat((12+Math.random()*3).toFixed(1)),  pressure: () => parseFloat((3.5+Math.random()*0.5).toFixed(1)), temp: () => 32+Math.floor(Math.random()*5) },
      warn:  { rate: () => parseFloat((4+Math.random()*2).toFixed(1)),   pressure: () => parseFloat((6.5+Math.random()*0.8).toFixed(1)), temp: () => 58+Math.floor(Math.random()*6) },
      fault: { rate: () => 0,                                            pressure: () => 0,                                              temp: () => 78+Math.floor(Math.random()*5) },
    },
    logMessages: {
      ok:    'FEED-01 — alimentation normale',
      warn:  'FEED-01 — pression clamp hors seuil, cadence réduite',
      fault: 'FEED-01 — arrêt feeder, défaut mécanique',
    },
  },

  // ── Convoyeur entrée ───────────────────────────────────────────────────────
  'CONV-IN': {
    id:    'CONV-IN',
    label: 'Convoyeur entrée',
    type:  'conveyor',
    sparkMetric: 'temp',
    thresholds: {
      speed:   { warnLow: 3  },
      current: { warn: 3.0, fault: 5.0 },
      temp:    { warn: 55,  fault: 75  },
    },
    metrics: [
      { key: 'speed',   label: 'Vitesse bande', unit: 'm/min', decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'current', label: 'Courant moteur', unit: 'A',    decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'temp',    label: 'Température',    unit: '°C',   decimals: 0, fmt: (v) => String(v) },
      { key: 'load',    label: 'Charge',         unit: '%',    decimals: 0, fmt: (v) => String(v) },
    ],
    simulate: {
      ok:    { speed: () => parseFloat((6+Math.random()*2).toFixed(1)),  current: () => parseFloat((1.8+Math.random()*0.3).toFixed(1)), temp: () => 30+Math.floor(Math.random()*4),  load: () => 55+Math.floor(Math.random()*15) },
      warn:  { speed: () => parseFloat((2+Math.random()*1.5).toFixed(1)), current: () => parseFloat((3.2+Math.random()*0.4).toFixed(1)), temp: () => 58+Math.floor(Math.random()*6),  load: () => 82+Math.floor(Math.random()*10) },
      fault: { speed: () => 0,                                            current: () => 0,                                              temp: () => 78+Math.floor(Math.random()*4),  load: () => 0 },
    },
    logMessages: {
      ok:    'CONV-IN — reprise normale',
      warn:  'CONV-IN — vitesse réduite, surcharge',
      fault: 'CONV-IN — arrêt convoyeur',
    },
  },

  // ── Convoyeur sortie ───────────────────────────────────────────────────────
  'CONV-OUT': {
    id:    'CONV-OUT',
    label: 'Convoyeur sortie',
    type:  'conveyor',
    sparkMetric: 'temp',
    thresholds: {
      speed:   { warnLow: 3  },
      current: { warn: 3.0, fault: 5.0 },
      temp:    { warn: 55,  fault: 75  },
    },
    metrics: [
      { key: 'speed',   label: 'Vitesse bande', unit: 'm/min', decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'current', label: 'Courant moteur', unit: 'A',    decimals: 1, fmt: (v) => v.toFixed(1) },
      { key: 'temp',    label: 'Température',    unit: '°C',   decimals: 0, fmt: (v) => String(v) },
      { key: 'load',    label: 'Charge',         unit: '%',    decimals: 0, fmt: (v) => String(v) },
    ],
    simulate: {
      ok:    { speed: () => parseFloat((6+Math.random()*2).toFixed(1)),  current: () => parseFloat((1.6+Math.random()*0.3).toFixed(1)), temp: () => 28+Math.floor(Math.random()*4),  load: () => 45+Math.floor(Math.random()*15) },
      warn:  { speed: () => parseFloat((2+Math.random()*1.5).toFixed(1)), current: () => parseFloat((3.2+Math.random()*0.4).toFixed(1)), temp: () => 56+Math.floor(Math.random()*6),  load: () => 80+Math.floor(Math.random()*12) },
      fault: { speed: () => 0,                                            current: () => 0,                                              temp: () => 76+Math.floor(Math.random()*5),  load: () => 0 },
    },
    logMessages: {
      ok:    'CONV-OUT — reprise normale',
      warn:  'CONV-OUT — vitesse réduite',
      fault: 'CONV-OUT — arrêt convoyeur',
    },
  },
}

// Helper : évaluer les seuils (compatible avec le getMetricColor générique)
export function getSawMetricColor(componentId, metricKey, value) {
  const comp = SAW_COMPONENTS[componentId]
  if (!comp) return '#e6edf3'
  const t = comp.thresholds[metricKey]
  if (!t) return '#e6edf3'
  if (t.fault !== undefined && value >= t.fault) return '#f85149'
  if (t.warn  !== undefined && value >= t.warn)  return '#d29922'
  if (t.warnLow !== undefined && value < t.warnLow && value > 0) return '#d29922'
  return '#e6edf3'
}
