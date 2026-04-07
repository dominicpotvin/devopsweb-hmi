import React from 'react'

const BTNS = [
  { state: 'ok',    label: '▶  Normal',  active: { bg: '#0d2818', color: '#3fb950', border: '#238636' } },
  { state: 'warn',  label: '⚠  Warning', active: { bg: '#2d1b00', color: '#d29922', border: '#9e6a03' } },
  { state: 'fault', label: '✕  Fault',   active: { bg: '#2d0a0a', color: '#f85149', border: '#da3633' } },
]

export default function SimulatorPanel({ motorState, onStateChange }) {
  return (
    <div style={{ background: '#0d1117', border: '1px solid #21262d', borderRadius: 8, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b949e' }}>Simulateur</span>
      {BTNS.map((btn) => {
        const isActive = motorState === btn.state
        return (
          <button key={btn.state} onClick={() => onStateChange(btn.state)}
            style={{
              width: '100%', padding: '8px 12px', borderRadius: 5,
              cursor: 'pointer', textAlign: 'left',
              fontFamily: 'monospace', fontSize: 12,
              transition: 'all 0.15s',
              background: isActive ? btn.active.bg    : '#161b22',
              color:      isActive ? btn.active.color : '#8b949e',
              border:    `1px solid ${isActive ? btn.active.border : '#30363d'}`,
            }}>
            {btn.label}
          </button>
        )
      })}
    </div>
  )
}