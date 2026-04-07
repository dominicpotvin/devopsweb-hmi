/**
 * EventLogV2.jsx
 *
 * Journal d'événements multi-composants.
 * Affiche deviceId + message + timestamp pour chaque entrée.
 */

import React, { useState } from 'react'

const STATE_COLOR = { ok: '#3fb950', warn: '#d29922', fault: '#f85149' }

export default function EventLogV2({ logs }) {
  const [filter, setFilter] = useState('ALL')

  const deviceIds = ['ALL', ...new Set(logs.map((l) => l.deviceId))]

  const filtered = filter === 'ALL'
    ? logs
    : logs.filter((l) => l.deviceId === filter)

  return (
    <div style={{
      background: '#0d1117', border: '1px solid #21262d',
      borderRadius: 8, padding: 16,
      display: 'flex', flexDirection: 'column', gap: 10,
    }}>
      {/* En-tête + filtre */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b949e' }}>
          Journal événements
        </span>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            background: '#161b22', border: '1px solid #30363d',
            borderRadius: 4, color: '#8b949e',
            fontFamily: 'monospace', fontSize: 10, padding: '2px 6px', cursor: 'pointer',
          }}
        >
          {deviceIds.map((id) => (
            <option key={id} value={id}>{id}</option>
          ))}
        </select>
      </div>

      {/* Entrées */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {filtered.length === 0 && (
          <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#484f58' }}>Aucun événement</span>
        )}
        {filtered.map((entry) => (
          <div key={entry.id} style={{
            display: 'grid',
            gridTemplateColumns: 'auto auto 1fr',
            gap: '0 8px',
            alignItems: 'start',
            padding: '5px 0',
            borderBottom: '1px solid #161b22',
            fontSize: 11, fontFamily: 'monospace',
          }}>
            <span style={{ color: '#484f58', opacity: 0.8, whiteSpace: 'nowrap' }}>{entry.time}</span>
            <span style={{
              background: '#161b22', borderRadius: 3,
              padding: '0 5px', fontSize: 10,
              color: STATE_COLOR[entry.state],
              whiteSpace: 'nowrap', alignSelf: 'center',
            }}>
              {entry.deviceId}
            </span>
            <span style={{ color: STATE_COLOR[entry.state], lineHeight: 1.4 }}>{entry.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}