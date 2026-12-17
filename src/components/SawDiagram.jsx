/**
 * SawDiagram.jsx — SVG scie radiale avec lame en rotation
 *
 * 4 composants cliquables :
 *  - SAW-MTR  : Moteur + lame (animation rotation CSS)
 *  - FEED-01  : Feeder automatique
 *  - CONV-IN  : Convoyeur entrée
 *  - CONV-OUT : Convoyeur sortie
 *
 * La lame tourne dynamiquement selon l'état :
 *  - ok    : rotation rapide (0.8s)
 *  - warn  : rotation lente (3s)
 *  - fault : arrêtée
 */

import React from 'react'
import { STATE_COLORS } from '../data/machineConfig'

function Halo({ state, x, y, w, h, rx = 6 }) {
  if (state === 'ok') return null
  return (
    <rect
      x={x} y={y} width={w} height={h} rx={rx}
      fill={state === 'fault' ? '#f8514918' : '#d2992218'}
      stroke={state === 'fault' ? '#f85149' : '#d29922'}
      strokeWidth="1.5"
      strokeDasharray={state === 'fault' ? '4,2' : 'none'}
    />
  )
}

function Led({ cx, cy, color, state }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="3.5" fill={color} />
      {state !== 'ok' && (
        <circle cx={cx} cy={cy} r="6" fill="none" stroke={color} strokeWidth="0.8" opacity="0.4" />
      )}
    </>
  )
}

// Génère les dents de la lame — dents larges et bien visibles
function BladeTeeth({ cx, cy, r, count }) {
  const teeth = []
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2
    // Base de la dent (sur le disque)
    const bx1 = cx + (r - 4) * Math.cos(angle - 0.04)
    const by1 = cy + (r - 4) * Math.sin(angle - 0.04)
    // Pointe de la dent (dépasse du disque)
    const px  = cx + (r + 3) * Math.cos(angle + 0.02)
    const py  = cy + (r + 3) * Math.sin(angle + 0.02)
    // Retour arrière
    const bx2 = cx + (r - 2) * Math.cos(angle + 0.07)
    const by2 = cy + (r - 2) * Math.sin(angle + 0.07)
    teeth.push(
      <path key={i}
        d={`M${bx1},${by1} L${px},${py} L${bx2},${by2}`}
        fill="currentColor" opacity={i % 2 === 0 ? 1 : 0.6}
      />
    )
  }
  return <>{teeth}</>
}

export default function SawDiagram({ devices, onDeviceClick }) {
  const saw   = devices['SAW-MTR']  ?? { state: 'ok' }
  const feed  = devices['FEED-01']  ?? { state: 'ok' }
  const convIn  = devices['CONV-IN']  ?? { state: 'ok' }
  const convOut = devices['CONV-OUT'] ?? { state: 'ok' }

  const cs  = STATE_COLORS[saw.state]
  const cf  = STATE_COLORS[feed.state]
  const ci  = STATE_COLORS[convIn.state]
  const co  = STATE_COLORS[convOut.state]

  // Vitesse de rotation selon état (assez lent pour voir les dents tourner)
  const bladeAnim = saw.state === 'ok'
    ? 'sawBlade 2s linear infinite'
    : saw.state === 'warn'
      ? 'sawBlade 10s linear infinite'
      : 'none'

  return (
    <div style={{ background: '#0d1117', border: '1px solid #21262d', borderRadius: 8, padding: 16 }}>
      <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#58a6ff', marginBottom: 12 }}>
        Scie Radiale — Schéma machine
      </div>

      <style>{`
        @keyframes sawBlade {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes convRight {
          from { transform: translateX(0); }
          to   { transform: translateX(16px); }
        }
      `}</style>

      <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', display: 'block' }}>

        {/* ── Bâti / sol ───────────────────────────────────────────── */}
        <rect x="20" y="220" width="560" height="16" rx="2" fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />
        {[60, 180, 380, 520].map((x, i) => (
          <rect key={i} x={x} y="236" width="14" height="28" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        ))}

        {/* ── Table de coupe ───────────────────────────────────────── */}
        <rect x="40" y="198" width="520" height="22" rx="2" fill="#21262d" stroke="#444c56" strokeWidth="0.8" />

        {/* ── CONV-IN (cliquable) ──────────────────────────────────── */}
        <g onClick={() => onDeviceClick?.('CONV-IN')} style={{ cursor: 'pointer' }} role="button" aria-label="Convoyeur entrée CONV-IN">
          <Halo state={convIn.state} x="20" y="182" w="148" h="28" rx="4" />
          <rect x="24" y="198" width="140" height="14" rx="2" fill={ci.bodyFill} stroke={ci.bodyStroke} strokeWidth="0.8" />
          {/* Rouleaux */}
          {[44, 74, 104, 134].map((cx, i) => (
            <circle key={i} cx={cx} cy="205" r="5" fill="#161b22" stroke={ci.bodyStroke} strokeWidth="0.8" />
          ))}
          {/* Bande animée — barres verticales défilantes */}
          <clipPath id="clipConvIn"><rect x="26" y="192" width="136" height="6" /></clipPath>
          <g clipPath="url(#clipConvIn)"
            style={{ animation: convIn.state !== 'fault' ? 'convRight 1s linear infinite' : 'none' }}>
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={22 + i * 16} y1="192" x2={22 + i * 16} y2="198"
                stroke={ci.bodyStroke} strokeWidth="1.2" opacity="0.6" />
            ))}
          </g>
          <Led cx="30" cy="190" color={ci.led} state={convIn.state} />
          <rect x="30" y="178" width="60" height="13" rx="2" fill="#0d1117" stroke={ci.bodyStroke} strokeWidth="0.5" />
          <text x="60" y="188" fontSize="8" fill={ci.labelColor} textAnchor="middle" fontFamily="monospace">CONV-IN</text>
        </g>

        {/* ── Matériau sur convoyeur entrée ─────────────────────────── */}
        <rect x="80" y="188" width="60" height="10" rx="1" fill="#3d3122" stroke="#6e5a30" strokeWidth="0.6" opacity="0.7" />

        {/* ── FEED-01 (cliquable) ──────────────────────────────────── */}
        <g onClick={() => onDeviceClick?.('FEED-01')} style={{ cursor: 'pointer' }} role="button" aria-label="Feeder FEED-01">
          <Halo state={feed.state} x="168" y="140" w="64" h="72" rx="4" />
          {/* Corps feeder */}
          <rect x="172" y="148" width="56" height="36" rx="3" fill={cf.bodyFill} stroke={cf.bodyStroke} strokeWidth="1.2" />
          {/* Vérin pousseur */}
          <rect x="188" y="184" width="24" height="14" rx="2" fill={cf.bodyFill} stroke={cf.bodyStroke} strokeWidth="0.8" />
          {/* Flèche direction poussée */}
          <path d="M192 191 L208 191 L204 187 M208 191 L204 195" fill="none" stroke={cf.bodyStroke} strokeWidth="1" />
          {/* Clamp */}
          <rect x="180" y="155" width="12" height="22" rx="2" fill="#161b22" stroke={cf.bodyStroke} strokeWidth="0.8" />
          <rect x="208" y="155" width="12" height="22" rx="2" fill="#161b22" stroke={cf.bodyStroke} strokeWidth="0.8" />
          {/* Hydraulique */}
          <circle cx="200" cy="164" r="6" fill="#161b22" stroke={cf.bodyStroke} strokeWidth="0.8" />
          <text x="200" y="167" fontSize="7" fill={cf.bodyStroke} textAnchor="middle" fontFamily="monospace">P</text>
          <Led cx="176" cy="152" color={cf.led} state={feed.state} />
          <rect x="174" y="138" width="52" height="13" rx="2" fill="#0d1117" stroke={cf.bodyStroke} strokeWidth="0.5" />
          <text x="200" y="148" fontSize="8" fill={cf.labelColor} textAnchor="middle" fontFamily="monospace">FEED-01</text>
        </g>

        {/* ── SAW-MTR (cliquable) — moteur + lame rotative ─────────── */}
        <g onClick={() => onDeviceClick?.('SAW-MTR')} style={{ cursor: 'pointer' }} role="button" aria-label="Moteur lame SAW-MTR">
          <Halo state={saw.state} x="256" y="58" w="128" h="158" rx="8" />

          {/* Bras de la scie */}
          <rect x="305" y="68" width="16" height="90" rx="3" fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />

          {/* Moteur */}
          <rect x="290" y="62" width="46" height="28" rx="4" fill={cs.bodyFill} stroke={cs.bodyStroke} strokeWidth="1.4" />
          {/* Ventilation moteur */}
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={298 + i * 8} y1="66" x2={298 + i * 8} y2="86"
              stroke={cs.bodyStroke} strokeWidth="0.5" opacity="0.5" />
          ))}
          <Led cx="294" cy="66" color={cs.led} state={saw.state} />

          {/* Label moteur */}
          <rect x="342" y="66" width="62" height="18" rx="2" fill="#0d1117" stroke={cs.bodyStroke} strokeWidth="0.6" />
          <text x="373" y="79" fontSize="9" fill={cs.labelColor} textAnchor="middle" fontFamily="monospace">SAW-MTR</text>
          <line x1="336" y1="76" x2="342" y2="76" stroke={cs.bodyStroke} strokeWidth="0.6" />

          {/* ── LAME ROTATIVE ──────────────────────────────────────── */}
          <g style={{
            transformOrigin: '313px 168px',
            animation: bladeAnim,
          }}>
            {/* Disque principal */}
            <circle cx="313" cy="168" r="38" fill="none" stroke={cs.bodyStroke} strokeWidth="2" />
            <circle cx="313" cy="168" r="36" fill="#161b22" fillOpacity="0.6" stroke="none" />

            {/* Dents de lame */}
            <g style={{ color: cs.bodyStroke }}>
              <BladeTeeth cx={313} cy={168} r={36} count={32} />
            </g>

            {/* Cercles intérieurs */}
            <circle cx="313" cy="168" r="24" fill="none" stroke={cs.bodyStroke} strokeWidth="0.5" opacity="0.3" />
            <circle cx="313" cy="168" r="12" fill="none" stroke={cs.bodyStroke} strokeWidth="0.5" opacity="0.3" />

            {/* Lignes radiales décoratives */}
            {[0, 60, 120, 180, 240, 300].map((a, i) => {
              const rad = a * Math.PI / 180
              return (
                <line key={i}
                  x1={313 + 8 * Math.cos(rad)} y1={168 + 8 * Math.sin(rad)}
                  x2={313 + 24 * Math.cos(rad)} y2={168 + 24 * Math.sin(rad)}
                  stroke={cs.bodyStroke} strokeWidth="0.6" opacity="0.4" />
              )
            })}

            {/* Repère visuel asymétrique — accroche l'oeil en rotation */}
            <line x1="313" y1="144" x2="313" y2="156"
              stroke="#e6edf3" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
            <circle cx="313" cy="150" r="2.5" fill="#e6edf3" opacity="0.5" />

            {/* Moyeu central */}
            <circle cx="313" cy="168" r="6" fill={cs.bodyFill} stroke={cs.bodyStroke} strokeWidth="1.2" />
            <circle cx="313" cy="168" r="2" fill={cs.bodyStroke} />
          </g>

          {/* Garde de sécurité (fixe, ne tourne pas) */}
          <path d="M275 148 Q275 120 313 120 Q351 120 351 148"
            fill="none" stroke="#444c56" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="313" y="115" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">GUARD</text>
        </g>

        {/* ── Zone de coupe (trait de coupe) ────────────────────────── */}
        <line x1="313" y1="198" x2="313" y2="210"
          stroke={saw.state === 'fault' ? '#f85149' : '#d29922'}
          strokeWidth="1.5" strokeDasharray="2 2" opacity="0.6" />

        {/* ── CONV-OUT (cliquable) ─────────────────────────────────── */}
        <g onClick={() => onDeviceClick?.('CONV-OUT')} style={{ cursor: 'pointer' }} role="button" aria-label="Convoyeur sortie CONV-OUT">
          <Halo state={convOut.state} x="432" y="182" w="148" h="28" rx="4" />
          <rect x="436" y="198" width="140" height="14" rx="2" fill={co.bodyFill} stroke={co.bodyStroke} strokeWidth="0.8" />
          {[456, 486, 516, 546].map((cx, i) => (
            <circle key={i} cx={cx} cy="205" r="5" fill="#161b22" stroke={co.bodyStroke} strokeWidth="0.8" />
          ))}
          {/* Bande animée — barres verticales défilantes */}
          <clipPath id="clipConvOut"><rect x="438" y="192" width="136" height="6" /></clipPath>
          <g clipPath="url(#clipConvOut)"
            style={{ animation: convOut.state !== 'fault' ? 'convRight 1s linear infinite' : 'none' }}>
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={434 + i * 16} y1="192" x2={434 + i * 16} y2="198"
                stroke={co.bodyStroke} strokeWidth="1.2" opacity="0.6" />
            ))}
          </g>
          <Led cx="442" cy="190" color={co.led} state={convOut.state} />
          <rect x="442" y="178" width="66" height="13" rx="2" fill="#0d1117" stroke={co.bodyStroke} strokeWidth="0.5" />
          <text x="475" y="188" fontSize="8" fill={co.labelColor} textAnchor="middle" fontFamily="monospace">CONV-OUT</text>
        </g>

        {/* ── Matériau coupé sur sortie ─────────────────────────────── */}
        <rect x="450" y="188" width="28" height="10" rx="1" fill="#3d3122" stroke="#6e5a30" strokeWidth="0.6" opacity="0.7" />
        <rect x="484" y="188" width="28" height="10" rx="1" fill="#3d3122" stroke="#6e5a30" strokeWidth="0.6" opacity="0.7" />

        {/* ── HMI / PLC ────────────────────────────────────────────── */}
        <rect x="32" y="60" width="58" height="58" rx="3" fill="#161b22" stroke="#30363d" strokeWidth="0.8" />
        <rect x="36" y="64" width="50" height="28" rx="2" fill="#0d1117" stroke="#30363d" strokeWidth="0.5" />
        <text x="61" y="82" fontSize="7" fill="#58a6ff" textAnchor="middle" fontFamily="monospace">HMI / PLC</text>
        {[{ cx: 44, col: '#3fb950' }, { cx: 56, col: '#d29922' }, { cx: 68, col: '#f85149' }, { cx: 80, col: '#58a6ff' }].map((b, i) => (
          <circle key={i} cx={b.cx} cy="104" r="4" fill="#21262d" stroke={b.col} strokeWidth="1" />
        ))}
        <text x="61" y="124" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">CTRL</text>

        {/* ── Collecteur copeaux ───────────────────────────────────── */}
        <rect x="480" y="60" width="80" height="44" rx="3" fill="#161b22" stroke="#30363d" strokeWidth="0.7" />
        <path d="M500 72 L520 82 L540 72 L540 92 L500 92 Z" fill="#21262d" stroke="#30363d" strokeWidth="0.6" />
        <text x="520" y="116" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">COPEAUX</text>

        {/* ── Flux matériau ─────────────────────────────────────────── */}
        <path d="M164 204 L172 204" stroke="#444c56" strokeWidth="0.8" strokeDasharray="2 2" markerEnd="url(#arrow)" />
        <path d="M228 204 L260 204" stroke="#444c56" strokeWidth="0.8" strokeDasharray="2 2" />
        <path d="M366 204 L436 204" stroke="#444c56" strokeWidth="0.8" strokeDasharray="2 2" />

        {/* ── Tooltip ──────────────────────────────────────────────── */}
        <text x="300" y="285" fontSize="8" fill="#30363d" textAnchor="middle" fontFamily="monospace">
          cliquer sur un composant pour le sélectionner
        </text>
      </svg>

      {/* Légende */}
      <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
        {[['#3fb950', 'Normal'], ['#d29922', 'Warning'], ['#f85149', 'Fault'], ['#58a6ff', 'Contrôle']].map(([color, label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontFamily: 'monospace', color: '#484f58' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: 'inline-block' }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
