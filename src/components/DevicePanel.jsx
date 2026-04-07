/**
 * DevicePanel.jsx — v2
 *
 * Panneau latéral d'un composant avec métriques + sparklines (feature C).
 *
 * Props :
 *  - deviceId  : 'MTR-01' | 'CONV-IN' | ...
 *  - state     : 'ok' | 'warn' | 'fault'
 *  - metrics   : { speed: 12450, temp: 42, ... }
 *  - history   : { temp: [40, 42, 41, ...], speed: [...], ... }
 */

import React, { useState } from 'react'
import { COMPONENTS, getMetricColor } from '../data/machineConfig'
import Sparkline from './Sparkline'

const BADGE = {
  ok:    { label: 'NORMAL',  bg: '#0d2818', color: '#3fb950', border: '#238636' },
  warn:  { label: 'WARNING', bg: '#2d1b00', color: '#d29922', border: '#9e6a03' },
  fault: { label: 'FAULT',   bg: '#2d0a0a', color: '#f85149', border: '#da3633' },
}

const TYPE_ICON = { motor: '⚙', conveyor: '▶▶' }

// Métriques à afficher en sparkline (les plus pertinentes visuellement)
const SPARKLINE_METRICS = {
  'MTR-01':  'temp',
  'CONV-IN': 'temp',
}

export default function DevicePanel({ deviceId, state, metrics, history }) {
  const comp = COMPONENTS[deviceId]
  if (!comp) return null

  const b = BADGE[state]
  const sparkMetricKey = SPARKLINE_METRICS[deviceId]
  const sparkMetric    = comp.metrics.find((m) => m.key === sparkMetricKey)
  const sparkHistory   = history?.[deviceId]?.[sparkMetricKey] ?? []
  const sparkColor     = getMetricColor(deviceId, sparkMetricKey, metrics?.[sparkMetricKey] ?? 0)

  return (
    <div style={{
      background: '#0d1117',
      border: `1px solid ${state !== 'ok' ? b.border : '#21262d'}`,
      borderRadius: 8, padding: 16,
      display: 'flex', flexDirection: 'column', gap: 10,
      transition: 'border-color 0.3s',
    }}>

      {/* En-tête */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 12 }}>{TYPE_ICON[comp.type] ?? '◆'}</span>
          <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8b949e' }}>
            {comp.id} — {comp.label}
          </span>
        </div>
      </div>

      {/* Badge état */}
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0.15}}`}</style>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '4px 10px', borderRadius: 4,
        background: b.bg, color: b.color, border: `1px solid ${b.border}`,
        fontSize: 11, fontFamily: 'monospace', fontWeight: 500, width: 'fit-content',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%', background: b.color, flexShrink: 0,
          animation: state !== 'ok'
            ? `blink ${state === 'fault' ? '0.5s' : '1s'} ease-in-out infinite`
            : 'none',
        }} />
        {b.label}
      </div>

      {/* Métriques */}
      {comp.metrics.map((m) => {
        const value = metrics?.[m.key] ?? 0
        const color = getMetricColor(comp.id, m.key, value)
        return (
          <div key={m.key} style={{
            display: 'flex', justifyContent: 'space-between',
            padding: '5px 0', borderBottom: '1px solid #161b22',
            fontSize: 12, fontFamily: 'monospace',
          }}>
            <span style={{ color: '#8b949e' }}>{m.label}</span>
            <span style={{ color, fontWeight: 500, transition: 'color 0.3s' }}>
              {m.fmt(value)} {m.unit}
            </span>
          </div>
        )
      })}

      {/* Sparkline température */}
      {sparkMetric && sparkHistory.length > 1 && (
        <div style={{
          marginTop: 4,
          padding: '10px 12px',
          background: '#161b22',
          borderRadius: 6,
          border: '1px solid #21262d',
        }}>
          <Sparkline
            data={sparkHistory}
            color={sparkColor !== '#e6edf3' ? sparkColor : '#58a6ff'}
            height={44}
            label={sparkMetric.label}
            unit={sparkMetric.unit}
            current={metrics?.[sparkMetricKey]}
            fmt={sparkMetric.fmt}
          />
        </div>
      )}
    </div>
  )
}