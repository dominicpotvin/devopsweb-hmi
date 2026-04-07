import React from 'react'
import { THRESHOLDS } from '../data/motorConfig'

const BADGE = {
  ok:    { label: 'NORMAL',  bg: '#0d2818', color: '#3fb950', border: '#238636' },
  warn:  { label: 'WARNING', bg: '#2d1b00', color: '#d29922', border: '#9e6a03' },
  fault: { label: 'FAULT',   bg: '#2d0a0a', color: '#f85149', border: '#da3633' },
}

function getColor(key, value) {
  const t = THRESHOLDS[key]
  if (!t) return '#e6edf3'
  if (t.fault !== undefined && value >= t.fault) return '#f85149'
  if (t.warn  !== undefined && value >= t.warn)  return '#d29922'
  if (t.warnLow !== undefined && value < t.warnLow && value > 0) return '#d29922'
  return '#e6edf3'
}

export default function MotorPanel({ motorState, metrics }) {
  const b = BADGE[motorState]
  const rows = [
    { key: 'speed',   label: 'Vitesse',     value: metrics.speed,   unit: 'rpm',  fmt: (v) => v.toLocaleString('fr-CA') },
    { key: 'temp',    label: 'Température', value: metrics.temp,    unit: '°C',   fmt: (v) => v },
    { key: 'current', label: 'Courant',     value: metrics.current, unit: 'A',    fmt: (v) => v.toFixed(1) },
    { key: 'vib',     label: 'Vibration',   value: metrics.vib,     unit: 'mm/s', fmt: (v) => v.toFixed(1) },
  ]
  return (
    <div style={{ background: '#0d1117', border: '1px solid #21262d', borderRadius: 8, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b949e' }}>MTR-01 — Broche</span>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0.15}}`}</style>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px', borderRadius: 4, background: b.bg, color: b.color, border: `1px solid ${b.border}`, fontSize: 12, fontFamily: 'monospace', fontWeight: 500, width: 'fit-content' }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: b.color, flexShrink: 0,
          animation: motorState !== 'ok' ? `blink ${motorState === 'fault' ? '0.5s' : '1s'} ease-in-out infinite` : 'none' }} />
        {b.label}
      </div>
      {rows.map((r) => (
        <div key={r.key} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #161b22', fontSize: 12, fontFamily: 'monospace' }}>
          <span style={{ color: '#8b949e' }}>{r.label}</span>
          <span style={{ color: getColor(r.key, r.value), fontWeight: 500, transition: 'color 0.3s' }}>{r.fmt(r.value)} {r.unit}</span>
        </div>
      ))}
    </div>
  )
}