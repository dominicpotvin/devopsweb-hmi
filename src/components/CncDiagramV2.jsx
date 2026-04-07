/**
 * CncDiagramV2.jsx
 *
 * SVG de la CNC avec 2 composants surveillés :
 *  - MTR-01  : moteur broche
 *  - CONV-IN : convoyeur entrée
 *
 * Props :
 *  - devices : { 'MTR-01': { state, metrics }, 'CONV-IN': { state, metrics } }
 *  - onDeviceClick : (deviceId) => void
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
        <circle cx={cx} cy={cy} r="6"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          opacity="0.4"
        />
      )}
    </>
  )
}

export default function CncDiagramV2({ devices, onDeviceClick }) {
  const motor = devices['MTR-01']   ?? { state: 'ok' }
  const conv  = devices['CONV-IN']  ?? { state: 'ok' }
  const cm    = STATE_COLORS[motor.state]
  const cc    = STATE_COLORS[conv.state]

  return (
    <div style={{ background: '#0d1117', border: '1px solid #21262d', borderRadius: 8, padding: 16 }}>
      <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#58a6ff', marginBottom: 12 }}>
        CNC — Schéma machine
      </div>

      <svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', display: 'block' }}>

        {/* ── Bâti ─────────────────────────────────────────────────── */}
        <rect x="30" y="140" width="500" height="20" rx="2" fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />
        {[50,195,345,470].map((x,i) => (
          <rect key={i} x={x} y="160" width="14" height="32" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        ))}

        {/* ── Table ────────────────────────────────────────────────── */}
        <rect x="62" y="126" width="436" height="15" rx="2" fill="#21262d" stroke="#444c56" strokeWidth="0.8" />

        {/* ── CONV-IN (cliquable) ───────────────────────────────────── */}
        <g
          onClick={() => onDeviceClick?.('CONV-IN')}
          style={{ cursor: 'pointer' }}
          role="button"
          aria-label="Convoyeur entrée CONV-IN"
        >
          <Halo state={conv.state} x="2" y="112" w="68" h="22" rx="4" />
          <rect x="4" y="126" width="60" height="10" rx="1"
            fill={cc.bodyFill} stroke={cc.bodyStroke} strokeWidth="0.8" />
          {[14,30,46].map((cx,i) => (
            <circle key={i} cx={cx} cy="131" r="4"
              fill="#161b22" stroke={cc.bodyStroke} strokeWidth="0.8" />
          ))}
          {/* Rouleaux animés (trait diagonal sur chaque rouleau) */}
          {[14,30,46].map((cx,i) => (
            <line key={i} x1={cx-2} y1="128" x2={cx+2} y2="134"
              stroke={cc.bodyStroke} strokeWidth="0.6" />
          ))}
          {/* LED convoyeur */}
          <Led cx="8" cy="128" color={cc.led} state={conv.state} />
          {/* Label */}
          <rect x="6" y="112" width="52" height="12" rx="2" fill="#0d1117" stroke={cc.bodyStroke} strokeWidth="0.5" />
          <text x="32" y="122" fontSize="7" fill={cc.labelColor} textAnchor="middle" fontFamily="monospace">CONV-IN</text>
        </g>

        {/* ── CONV-OUT (statique, non surveillé) ───────────────────── */}
        <rect x="496" y="126" width="60" height="10" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        {[506,522,538].map((cx,i) => (
          <circle key={i} cx={cx} cy="131" r="4" fill="#21262d" stroke="#444c56" strokeWidth="0.8" />
        ))}
        <text x="526" y="148" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">CONV-OUT</text>

        {/* ── Portique axe Y ───────────────────────────────────────── */}
        <rect x="200" y="50" width="160" height="9" rx="2" fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />
        <rect x="204" y="59" width="7" height="68" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        <rect x="349" y="59" width="7" height="68" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        <text x="280" y="44" fontSize="8" fill="#484f58" textAnchor="middle" fontFamily="monospace">AXE-Y</text>

        {/* Rail axe X */}
        <rect x="210" y="54" width="140" height="10" rx="1" fill="#21262d" stroke="#58a6ff" strokeWidth="0.5" opacity="0.7" />

        {/* Flèche axe X */}
        <path d="M110,120 L200,120" stroke="#444c56" strokeWidth="0.5" strokeDasharray="3,2" />
        <text x="155" y="115" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">AXE-X</text>

        {/* ── Moteur broche MTR-01 (cliquable) ─────────────────────── */}
        <g
          onClick={() => onDeviceClick?.('MTR-01')}
          style={{ cursor: 'pointer' }}
          role="button"
          aria-label="Moteur broche MTR-01"
        >
          <Halo state={motor.state} x="256" y="56" w="36" h="78" rx="6" />
          {/* Corps */}
          <rect x="260" y="62" width="28" height="22" rx="3"
            fill={cm.bodyFill} stroke={cm.bodyStroke} strokeWidth="1.4" />
          {/* Ventilateur */}
          <circle cx="274" cy="73" r="8" fill="#161b22" stroke={cm.bodyStroke} strokeWidth="0.8" />
          <line x1="274" y1="65" x2="274" y2="81" stroke={cm.bodyStroke} strokeWidth="0.8" />
          <line x1="266" y1="73" x2="282" y2="73" stroke={cm.bodyStroke} strokeWidth="0.8" />
          <line x1="268" y1="67" x2="280" y2="79" stroke={cm.bodyStroke} strokeWidth="0.5" />
          <line x1="280" y1="67" x2="268" y2="79" stroke={cm.bodyStroke} strokeWidth="0.5" />
          {/* Broche */}
          <rect x="270" y="84" width="8" height="28" rx="2"
            fill={cm.bodyFill} stroke={cm.bodyStroke} strokeWidth="0.9" />
          {/* Outil */}
          <path d="M269,112 L279,112 L274,124 Z" fill="#444c56" stroke={cm.bodyStroke} strokeWidth="0.5" />
          {/* LED */}
          <Led cx="264" cy="64" color={cm.led} state={motor.state} />
          {/* Label */}
          <rect x="294" y="66" width="58" height="18" rx="2" fill="#0d1117" stroke={cm.bodyStroke} strokeWidth="0.6" />
          <text x="323" y="79" fontSize="9" fill={cm.labelColor} textAnchor="middle" fontFamily="monospace">MTR-01</text>
          <line x1="288" y1="73" x2="294" y2="73" stroke={cm.bodyStroke} strokeWidth="0.6" />
        </g>

        {/* ── HMI / PLC ─────────────────────────────────────────────── */}
        <rect x="32" y="50" width="58" height="58" rx="3" fill="#161b22" stroke="#30363d" strokeWidth="0.8" />
        <rect x="36" y="54" width="50" height="28" rx="2" fill="#0d1117" stroke="#30363d" strokeWidth="0.5" />
        <text x="61" y="72" fontSize="7" fill="#58a6ff" textAnchor="middle" fontFamily="monospace">HMI / PLC</text>
        {[{cx:44,col:'#3fb950'},{cx:56,col:'#d29922'},{cx:68,col:'#f85149'},{cx:80,col:'#58a6ff'}].map((b,i) => (
          <circle key={i} cx={b.cx} cy="94" r="4" fill="#21262d" stroke={b.col} strokeWidth="1" />
        ))}
        <text x="61" y="114" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">CTRL</text>

        {/* ── Aspiration ───────────────────────────────────────────── */}
        <rect x="430" y="50" width="68" height="44" rx="3" fill="#161b22" stroke="#30363d" strokeWidth="0.7" />
        <circle cx="464" cy="72" r="14" fill="#21262d" stroke="#30363d" strokeWidth="0.8" />
        <circle cx="464" cy="72" r="7" fill="#161b22" stroke="#444c56" strokeWidth="0.6" />
        <text x="464" y="106" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">ASPIR</text>

        {/* ── Tooltip hint ─────────────────────────────────────────── */}
        <text x="280" y="250" fontSize="8" fill="#30363d" textAnchor="middle" fontFamily="monospace">
          cliquer sur un composant pour le sélectionner
        </text>
      </svg>

      {/* Légende */}
      <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
        {[['#3fb950','Normal'],['#d29922','Warning'],['#f85149','Fault'],['#58a6ff','Axe / guide']].map(([color, label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontFamily: 'monospace', color: '#484f58' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: 'inline-block' }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}