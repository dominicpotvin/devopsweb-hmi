/**
 * motorConfig.js
 *
 * Source unique de vérité pour :
 *  - Les seuils d'alerte du moteur MTR-01
 *  - Les couleurs SVG par état
 *  - Les valeurs simulées par état
 *
 * Dans un vrai projet : remplacer SIMULATED_VALUES
 * par un appel API/WebSocket vers ton PLC ou backend.
 */

// ─── Seuils métier ────────────────────────────────────────────────────────────
export const THRESHOLDS = {
  temp:    { warn: 70,  fault: 95  },   // °C
  current: { warn: 6.0, fault: 8.5 },   // A
  vib:     { warn: 2.0, fault: 5.0 },   // mm/s
  speed:   { warnLow: 10000 },           // rpm — trop bas = warning
}

// ─── Couleurs SVG par état ────────────────────────────────────────────────────
export const STATE_COLORS = {
  ok: {
    bodyFill:   '#21262d',
    bodyStroke: '#30363d',
    led:        '#3fb950',
    labelColor: '#8b949e',
  },
  warn: {
    bodyFill:   '#2d1b00',
    bodyStroke: '#9e6a03',
    led:        '#d29922',
    labelColor: '#d29922',
  },
  fault: {
    bodyFill:   '#2d0a0a',
    bodyStroke: '#da3633',
    led:        '#f85149',
    labelColor: '#f85149',
  },
}

// ─── Données simulées par état ────────────────────────────────────────────────
// Remplace ces valeurs par des données réelles (fetch / WebSocket)
export const SIMULATED_VALUES = {
  ok: {
    speed:   () => 12400 + Math.floor(Math.random() * 150),
    temp:    () => 40 + Math.floor(Math.random() * 5),
    current: () => parseFloat((4.0 + Math.random() * 0.4).toFixed(1)),
    vib:     () => parseFloat((0.7 + Math.random() * 0.3).toFixed(1)),
  },
  warn: {
    speed:   () => 11000 + Math.floor(Math.random() * 500),
    temp:    () => 73 + Math.floor(Math.random() * 8),
    current: () => parseFloat((6.5 + Math.random() * 0.6).toFixed(1)),
    vib:     () => parseFloat((2.1 + Math.random() * 0.6).toFixed(1)),
  },
  fault: {
    speed:   () => 0,
    temp:    () => 100 + Math.floor(Math.random() * 8),
    current: () => 0,
    vib:     () => parseFloat((7.5 + Math.random() * 1.5).toFixed(1)),
  },
}

// ─── Labels affichage ─────────────────────────────────────────────────────────
export const STATE_LABELS = {
  ok:    'NORMAL',
  warn:  'WARNING',
  fault: 'FAULT',
}

export const LOG_MESSAGES = {
  ok:    'MTR-01 — retour en état normal',
  warn:  'MTR-01 — température / vibration hors seuil',
  fault: 'MTR-01 — défaut critique, broche arrêtée',
}
