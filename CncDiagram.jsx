/**
 * CncDiagram.jsx
 *
 * SVG inline de la machine CNC.
 * Reçoit motorState en prop → applique les couleurs via STATE_COLORS.
 *
 * Pour adapter à ta vraie machine :
 *  1. Exporte une vue de dessus depuis SolidWorks (File > Save As > SVG)
 *  2. Ouvre dans Inkscape, donne des IDs clairs à chaque groupe de composant
 *  3. Remplace le SVG ci-dessous en gardant la même logique de props
 */

import React from 'react'
import { STATE_COLORS } from '../data/motorConfig'
import styles from './CncDiagram.module.css'

export default function CncDiagram({ motorState, onMotorClick }) {
  const c = STATE_COLORS[motorState]

  return (
    <div className={styles.wrapper}>
      <span className={styles.title}>CNC — Schéma machine</span>

      <svg
        viewBox="0 0 520 240"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svg}
        aria-label="Schéma CNC avec moteur MTR-01"
      >
        <defs>
          <marker id="arrowGray" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#444c56" />
          </marker>
        </defs>

        {/* ── Bâti principal ─────────────────────────────────────── */}
        <rect x="30" y="130" width="460" height="20" rx="2"
          fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />

        {/* Pieds */}
        {[50, 190, 320, 460].map((x, i) => (
          <rect key={i} x={x} y="150" width="14" height="32" rx="1"
            fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        ))}

        {/* ── Table de travail ───────────────────────────────────── */}
        <rect x="62" y="116" width="396" height="15" rx="2"
          fill="#21262d" stroke="#444c56" strokeWidth="0.8" />

        {/* ── Convoyeur entrée (gauche) ──────────────────────────── */}
        <rect x="2" y="119" width="62" height="10" rx="1"
          fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        {[12, 28, 44].map((cx, i) => (
          <circle key={i} cx={cx} cy="124" r="4"
            fill="#21262d" stroke="#444c56" strokeWidth="0.8" />
        ))}
        <text x="32" y="140" fontSize="8" fill="#484f58"
          textAnchor="middle" fontFamily="monospace">CONV-IN</text>

        {/* Flèche entrée */}
        <path d="M2,124 L0,124" stroke="#444c56" strokeWidth="0.5"
          markerEnd="url(#arrowGray)" />

        {/* ── Convoyeur sortie (droite) ──────────────────────────── */}
        <rect x="456" y="119" width="62" height="10" rx="1"
          fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        {[466, 482, 498].map((cx, i) => (
          <circle key={i} cx={cx} cy="124" r="4"
            fill="#21262d" stroke="#444c56" strokeWidth="0.8" />
        ))}
        <text x="487" y="140" fontSize="8" fill="#484f58"
          textAnchor="middle" fontFamily="monospace">CONV-OUT</text>

        {/* ── Portique axe Y ─────────────────────────────────────── */}
        <rect x="190" y="46" width="140" height="9" rx="2"
          fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />
        {/* Colonnes */}
        <rect x="194" y="55" width="7" height="62" rx="1"
          fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        <rect x="319" y="55" width="7" height="62" rx="1"
          fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        <text x="260" y="40" fontSize="8" fill="#484f58"
          textAnchor="middle" fontFamily="monospace">AXE-Y</text>

        {/* Rail axe X sur portique */}
        <rect x="200" y="50" width="120" height="10" rx="1"
          fill="#21262d" stroke="#58a6ff" strokeWidth="0.5" opacity="0.7" />

        {/* Indicateur axe X */}
        <path d="M110,110 L190,110" stroke="#444c56" strokeWidth="0.5"
          strokeDasharray="3,2" markerEnd="url(#arrowGray)" />
        <text x="150" y="105" fontSize="7" fill="#484f58"
          textAnchor="middle" fontFamily="monospace">AXE-X</text>

        {/* ── Moteur broche MTR-01 (cliquable) ───────────────────── */}
        <g
          id="motor-group"
          onClick={onMotorClick}
          style={{ cursor: 'pointer' }}
          role="button"
          aria-label="Moteur MTR-01 — cliquer pour détails"
        >
          {/* Halo de surbrillance état */}
          {motorState !== 'ok' && (
            <rect x="244" y="52" width="36" height="76" rx="6"
              fill={motorState === 'fault' ? '#f8514922' : '#d2992222'}
              stroke={motorState === 'fault' ? '#f85149' : '#d29922'}
              strokeWidth="1.5"
              strokeDasharray={motorState === 'fault' ? '4,2' : 'none'}
            />
          )}

          {/* Corps moteur */}
          <rect id="motor-body" x="248" y="58" width="28" height="22" rx="3"
            fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1.4" />

          {/* Ventilateur */}
          <circle id="motor-fan" cx="262" cy="69" r="8"
            fill="#161b22" stroke={c.bodyStroke} strokeWidth="0.8" />
          <line x1="262" y1="61" x2="262" y2="77"
            stroke={c.bodyStroke} strokeWidth="0.8" />
          <line x1="254" y1="69" x2="270" y2="69"
            stroke={c.bodyStroke} strokeWidth="0.8" />
          <line x1="256" y1="63" x2="268" y2="75"
            stroke={c.bodyStroke} strokeWidth="0.5" />
          <line x1="268" y1="63" x2="256" y2="75"
            stroke={c.bodyStroke} strokeWidth="0.5" />

          {/* Axe Z / broche */}
          <rect id="spindle" x="258" y="80" width="8" height="28" rx="2"
            fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="0.9" />

          {/* Outil */}
          <path id="tool-tip" d="M257,108 L267,108 L262,120 Z"
            fill="#444c56" stroke={c.bodyStroke} strokeWidth="0.5" />

          {/* LED état */}
          <circle id="motor-led" cx="252" cy="60" r="3.5"
            fill={c.led} />

          {/* Label + boîte info */}
          <rect x="282" y="62" width="58" height="18" rx="2"
            fill="#0d1117" stroke={c.bodyStroke} strokeWidth="0.6" />
          <text id="motor-label" x="311" y="75" fontSize="9"
            fill={c.labelColor} textAnchor="middle" fontFamily="monospace">
            MTR-01
          </text>
          {/* Ligne de rattachement */}
          <line x1="276" y1="69" x2="282" y2="71"
            stroke={c.bodyStroke} strokeWidth="0.6" />
        </g>

        {/* ── Panneau HMI / PLC ──────────────────────────────────── */}
        <rect x="32" y="46" width="58" height="56" rx="3"
          fill="#161b22" stroke="#30363d" strokeWidth="0.8" />
        <rect x="36" y="50" width="50" height="28" rx="2"
          fill="#0d1117" stroke="#30363d" strokeWidth="0.5" />
        <text x="61" y="68" fontSize="7" fill="#58a6ff"
          textAnchor="middle" fontFamily="monospace">HMI / PLC</text>
        {/* Témoins */}
        {[
          { cx: 44, color: '#3fb950' },
          { cx: 56, color: '#d29922' },
          { cx: 68, color: '#f85149' },
          { cx: 80, color: '#58a6ff' },
        ].map((btn, i) => (
          <circle key={i} cx={btn.cx} cy="88"
            r="4" fill="#21262d" stroke={btn.color} strokeWidth="1" />
        ))}
        <text x="61" y="108" fontSize="7" fill="#484f58"
          textAnchor="middle" fontFamily="monospace">CTRL</text>

        {/* ── Aspiration ─────────────────────────────────────────── */}
        <rect x="398" y="46" width="68" height="42" rx="3"
          fill="#161b22" stroke="#30363d" strokeWidth="0.7" />
        <circle cx="432" cy="67" r="14"
          fill="#21262d" stroke="#30363d" strokeWidth="0.8" />
        <circle cx="432" cy="67" r="7"
          fill="#161b22" stroke="#444c56" strokeWidth="0.6" />
        <text x="432" y="100" fontSize="7" fill="#484f58"
          textAnchor="middle" fontFamily="monospace">ASPIR</text>
      </svg>

      {/* Légende */}
      <div className={styles.legend}>
        {[
          { color: '#3fb950', label: 'Normal' },
          { color: '#d29922', label: 'Warning' },
          { color: '#f85149', label: 'Fault' },
          { color: '#58a6ff', label: 'Axe / guide' },
        ].map((item) => (
          <div key={item.label} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: item.color }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
