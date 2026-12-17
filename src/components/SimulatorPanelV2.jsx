/**
 * SimulatorPanelV2.jsx
 *
 * Simulateur générique : affiche un groupe de boutons
 * pour CHAQUE composant défini dans machineConfig.js.
 */

import React from 'react'
import { COMPONENTS as DEFAULT_COMPS } from '../data/machineConfig'

const STATES = [
  { state: 'ok',    label: '▶  Normal',  style: { active: { bg: '#0d2818', color: '#3fb950', border: '#238636' } } },
  { state: 'warn',  label: '⚠  Warning', style: { active: { bg: '#2d1b00', color: '#d29922', border: '#9e6a03' } } },
  { state: 'fault', label: '✕  Fault',   style: { active: { bg: '#2d0a0a', color: '#f85149', border: '#da3633' } } },
]

const TYPE_ICON = { motor: '⚙', conveyor: '▶▶', saw: '◎', feeder: '⇥' }

export default function SimulatorPanelV2({ devices, onStateChange, components }) {
  const COMPS = components || DEFAULT_COMPS
  return (
    <div style={{
      background: '#0d1117', border: '1px solid #21262d',
      borderRadius: 8, padding: 16,
      display: 'flex', flexDirection: 'column', gap: 16,
    }}>
      <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b949e' }}>
        Simulateur
      </span>

      {Object.values(COMPS).map((comp) => {
        const currentState = devices[comp.id]?.state ?? 'ok'
        return (
          <div key={comp.id}>
            {/* Label composant */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span style={{ fontSize: 11 }}>{TYPE_ICON[comp.type] ?? '◆'}</span>
              <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#484f58', letterSpacing: '0.08em' }}>
                {comp.id}
              </span>
            </div>

            {/* Boutons d'état */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {STATES.map((s) => {
                const isActive = currentState === s.state
                const a = s.style.active
                return (
                  <button
                    key={s.state}
                    onClick={() => onStateChange(comp.id, s.state)}
                    style={{
                      width: '100%', padding: '6px 10px',
                      borderRadius: 4, cursor: 'pointer', textAlign: 'left',
                      fontFamily: 'monospace', fontSize: 11,
                      transition: 'all 0.15s',
                      background: isActive ? a.bg    : '#161b22',
                      color:      isActive ? a.color : '#8b949e',
                      border:    `1px solid ${isActive ? a.border : '#30363d'}`,
                    }}
                  >
                    {s.label}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}