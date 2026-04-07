import React from 'react'
import { STATE_COLORS } from '../data/motorConfig'

export default function CncDiagram({ motorState }) {
  const c = STATE_COLORS[motorState]

  return (
    <div style={{ background: '#0d1117', border: '1px solid #21262d', borderRadius: 8, padding: 16 }}>
      <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#58a6ff', marginBottom: 12 }}>
        CNC — Schéma machine
      </div>
      <svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', display: 'block' }}>
        {/* Bâti */}
        <rect x="30" y="130" width="460" height="20" rx="2" fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />
        {[50,190,320,460].map((x,i) => <rect key={i} x={x} y="150" width="14" height="32" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />)}
        {/* Table */}
        <rect x="62" y="116" width="396" height="15" rx="2" fill="#21262d" stroke="#444c56" strokeWidth="0.8" />
        {/* Convoyeur entrée */}
        <rect x="2" y="119" width="62" height="10" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        {[12,28,44].map((cx,i) => <circle key={i} cx={cx} cy="124" r="4" fill="#21262d" stroke="#444c56" strokeWidth="0.8" />)}
        <text x="32" y="140" fontSize="8" fill="#484f58" textAnchor="middle" fontFamily="monospace">CONV-IN</text>
        {/* Convoyeur sortie */}
        <rect x="456" y="119" width="62" height="10" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        {[466,482,498].map((cx,i) => <circle key={i} cx={cx} cy="124" r="4" fill="#21262d" stroke="#444c56" strokeWidth="0.8" />)}
        <text x="487" y="140" fontSize="8" fill="#484f58" textAnchor="middle" fontFamily="monospace">CONV-OUT</text>
        {/* Portique */}
        <rect x="190" y="46" width="140" height="9" rx="2" fill="#1c2128" stroke="#30363d" strokeWidth="0.8" />
        <rect x="194" y="55" width="7" height="62" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        <rect x="319" y="55" width="7" height="62" rx="1" fill="#161b22" stroke="#30363d" strokeWidth="0.6" />
        <text x="260" y="40" fontSize="8" fill="#484f58" textAnchor="middle" fontFamily="monospace">AXE-Y</text>
        <rect x="200" y="50" width="120" height="10" rx="1" fill="#21262d" stroke="#58a6ff" strokeWidth="0.5" opacity="0.7" />
        {/* Moteur MTR-01 */}
        <g style={{ cursor: 'pointer' }}>
          {motorState !== 'ok' && (
            <rect x="244" y="52" width="36" height="76" rx="6"
              fill={motorState === 'fault' ? '#f8514922' : '#d2992222'}
              stroke={motorState === 'fault' ? '#f85149' : '#d29922'}
              strokeWidth="1.5"
              strokeDasharray={motorState === 'fault' ? '4,2' : 'none'} />
          )}
          <rect x="248" y="58" width="28" height="22" rx="3" fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1.4" />
          <circle cx="262" cy="69" r="8" fill="#161b22" stroke={c.bodyStroke} strokeWidth="0.8" />
          <line x1="262" y1="61" x2="262" y2="77" stroke={c.bodyStroke} strokeWidth="0.8" />
          <line x1="254" y1="69" x2="270" y2="69" stroke={c.bodyStroke} strokeWidth="0.8" />
          <rect x="258" y="80" width="8" height="28" rx="2" fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="0.9" />
          <path d="M257,108 L267,108 L262,120 Z" fill="#444c56" stroke={c.bodyStroke} strokeWidth="0.5" />
          <circle cx="252" cy="60" r="3.5" fill={c.led} />
          <rect x="282" y="62" width="58" height="18" rx="2" fill="#0d1117" stroke={c.bodyStroke} strokeWidth="0.6" />
          <text x="311" y="75" fontSize="9" fill={c.labelColor} textAnchor="middle" fontFamily="monospace">MTR-01</text>
          <line x1="276" y1="69" x2="282" y2="71" stroke={c.bodyStroke} strokeWidth="0.6" />
        </g>
        {/* HMI/PLC */}
        <rect x="32" y="46" width="58" height="56" rx="3" fill="#161b22" stroke="#30363d" strokeWidth="0.8" />
        <rect x="36" y="50" width="50" height="28" rx="2" fill="#0d1117" stroke="#30363d" strokeWidth="0.5" />
        <text x="61" y="68" fontSize="7" fill="#58a6ff" textAnchor="middle" fontFamily="monospace">HMI / PLC</text>
        {[{cx:44,col:'#3fb950'},{cx:56,col:'#d29922'},{cx:68,col:'#f85149'},{cx:80,col:'#58a6ff'}].map((b,i) =>
          <circle key={i} cx={b.cx} cy="88" r="4" fill="#21262d" stroke={b.col} strokeWidth="1" />)}
        {/* Aspiration */}
        <rect x="398" y="46" width="68" height="42" rx="3" fill="#161b22" stroke="#30363d" strokeWidth="0.7" />
        <circle cx="432" cy="67" r="14" fill="#21262d" stroke="#30363d" strokeWidth="0.8" />
        <circle cx="432" cy="67" r="7" fill="#161b22" stroke="#444c56" strokeWidth="0.6" />
        <text x="432" y="100" fontSize="7" fill="#484f58" textAnchor="middle" fontFamily="monospace">ASPIR</text>
      </svg>
      {/* Légende */}
      <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
        {[['#3fb950','Normal'],['#d29922','Warning'],['#f85149','Fault']].map(([color, label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontFamily: 'monospace', color: '#484f58' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: 'inline-block' }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}