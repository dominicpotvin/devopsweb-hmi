/**
 * Sparkline.jsx
 *
 * Mini graphique de tendance en SVG pur — zéro dépendance.
 * Utilisé dans DevicePanel pour visualiser l'historique d'une métrique.
 *
 * Props :
 *  - data    : number[]        — tableau de valeurs (max 40 points)
 *  - color   : string          — couleur de la ligne (#3fb950, #d29922, #f85149)
 *  - height  : number          — hauteur du SVG (défaut: 36)
 *  - label   : string          — ex: "Température"
 *  - unit    : string          — ex: "°C"
 *  - current : number          — valeur courante affichée à droite
 *  - fmt     : (v) => string   — formateur de la valeur
 */

import React from 'react'

export default function Sparkline({
  data    = [],
  color   = '#58a6ff',
  height  = 40,
  label   = '',
  unit    = '',
  current = null,
  fmt     = (v) => String(v),
}) {
  const W = 160
  const H = height
  const PAD = 3

  // Pas assez de points pour tracer
  if (data.length < 2) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: H, color: '#30363d', fontFamily: 'monospace', fontSize: 10 }}>
        — collecte en cours —
      </div>
    )
  }

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1   // éviter division par zéro

  // Convertit une valeur en coordonnée Y (inversé : 0 = haut)
  const toY = (v) => PAD + (H - PAD * 2) * (1 - (v - min) / range)
  const toX = (i) => (i / (data.length - 1)) * W

  // Construire le path SVG
  const points = data.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`)
  const linePath = `M ${points.join(' L ')}`

  // Zone remplie sous la courbe
  const areaPath = `M ${toX(0).toFixed(1)},${H} L ${points.join(' L ')} L ${toX(data.length - 1).toFixed(1)},${H} Z`

  // Dernier point (point live)
  const lastX = toX(data.length - 1)
  const lastY = toY(data[data.length - 1])

  // Min/max labels
  const showMinMax = max - min > 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>

      {/* Label + valeur courante */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#484f58' }}>{label}</span>
        <span style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 600, color, transition: 'color 0.3s' }}>
          {current !== null ? fmt(current) : fmt(data[data.length - 1])}
          <span style={{ fontSize: 10, fontWeight: 400, color: '#484f58', marginLeft: 3 }}>{unit}</span>
        </span>
      </div>

      {/* SVG sparkline */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: H, display: 'block', overflow: 'visible' }}
        aria-label={`Graphique ${label}`}
      >
        {/* Ligne de base */}
        <line x1="0" y1={H} x2={W} y2={H}
          stroke="#21262d" strokeWidth="0.5" />

        {/* Zone remplie */}
        <path d={areaPath}
          fill={color} fillOpacity="0.08" />

        {/* Ligne principale */}
        <path d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round" />

        {/* Point live (dernier point) */}
        <circle cx={lastX} cy={lastY} r="2.5" fill={color} />
        <circle cx={lastX} cy={lastY} r="5"
          fill="none" stroke={color} strokeWidth="0.8" opacity="0.4" />

        {/* Labels min/max optionnels */}
        {showMinMax && (
          <>
            <text x="2" y={toY(max) - 3}
              fontSize="7" fill="#30363d" fontFamily="monospace">
              {fmt(max)}
            </text>
            <text x="2" y={Math.min(toY(min) + 8, H - 1)}
              fontSize="7" fill="#30363d" fontFamily="monospace">
              {fmt(min)}
            </text>
          </>
        )}
      </svg>
    </div>
  )
}