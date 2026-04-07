import React from 'react'

const STATE_COLOR = { ok: '#3fb950', warn: '#d29922', fault: '#f85149' }

export default function EventLog({ logs }) {
  return (
    <div style={{ background: '#0d1117', border: '1px solid #21262d', borderRadius: 8, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b949e' }}>Journal événements</span>
      {logs.map((entry) => (
        <div key={entry.id} style={{ display: 'flex', gap: 8, padding: '4px 0', borderBottom: '1px solid #161b22', fontSize: 11, fontFamily: 'monospace', color: STATE_COLOR[entry.state] }}>
          <span style={{ opacity: 0.7, flexShrink: 0 }}>{entry.time}</span>
          <span>{entry.msg}</span>
        </div>
      ))}
    </div>
  )
}