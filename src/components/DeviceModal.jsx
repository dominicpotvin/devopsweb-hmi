/**
 * DeviceModal.jsx
 *
 * Modal de détail d'un composant.
 * S'ouvre au clic sur un composant dans le SVG.
 *
 * Props :
 *  - deviceId  : 'MTR-01' | 'CONV-IN' | null
 *  - devices   : état global de tous les composants
 *  - logs      : journal global (filtré par deviceId ici)
 *  - onClose   : () => void
 */

import React, { useEffect } from 'react'
import { COMPONENTS as DEFAULT_COMPS, getMetricColor, STATE_COLORS } from '../data/machineConfig'

const BADGE = {
  ok:    { label: 'NORMAL',  bg: '#0d2818', color: '#3fb950', border: '#238636' },
  warn:  { label: 'WARNING', bg: '#2d1b00', color: '#d29922', border: '#9e6a03' },
  fault: { label: 'FAULT',   bg: '#2d0a0a', color: '#f85149', border: '#da3633' },
}

const TYPE_ICON = { motor: '⚙', conveyor: '▶▶', saw: '◎', feeder: '⇥' }
const STATE_COLOR = { ok: '#3fb950', warn: '#d29922', fault: '#f85149' }

// ── Mini SVG representant le composant ────────────────────────────────────────
function ComponentIcon({ type, state }) {
  const c = STATE_COLORS[state]
  if (type === 'motor') {
    return (
      <svg viewBox="0 0 60 60" style={{ width: 60, height: 60 }}>
        <rect x="10" y="15" width="40" height="30" rx="4"
          fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1.5" />
        <circle cx="30" cy="30" r="10"
          fill="#161b22" stroke={c.bodyStroke} strokeWidth="1" />
        <line x1="30" y1="20" x2="30" y2="40" stroke={c.bodyStroke} strokeWidth="1" />
        <line x1="20" y1="30" x2="40" y2="30" stroke={c.bodyStroke} strokeWidth="1" />
        <rect x="27" y="45" width="6" height="12" rx="2"
          fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1" />
        <circle cx="14" cy="18" r="3" fill={c.led} />
      </svg>
    )
  }
  if (type === 'conveyor') {
    return (
      <svg viewBox="0 0 80 40" style={{ width: 80, height: 40 }}>
        <rect x="4" y="14" width="72" height="12" rx="2"
          fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1.2" />
        {[14, 30, 46, 62].map((cx, i) => (
          <circle key={i} cx={cx} cy="20" r="5"
            fill="#161b22" stroke={c.bodyStroke} strokeWidth="1" />
        ))}
        <circle cx="8" cy="20" r="3" fill={c.led} />
      </svg>
    )
  }
  if (type === 'saw') {
    return (
      <svg viewBox="0 0 60 60" style={{ width: 60, height: 60 }}>
        <circle cx="30" cy="30" r="20" fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1.5" />
        <circle cx="30" cy="30" r="4" fill="#161b22" stroke={c.bodyStroke} strokeWidth="1" />
        {[0,45,90,135,180,225,270,315].map((a,i) => {
          const r1 = 14, r2 = 20, rad = a * Math.PI / 180
          return <line key={i} x1={30+r1*Math.cos(rad)} y1={30+r1*Math.sin(rad)} x2={30+r2*Math.cos(rad)} y2={30+r2*Math.sin(rad)} stroke={c.bodyStroke} strokeWidth="1" />
        })}
        <circle cx="14" cy="14" r="3" fill={c.led} />
      </svg>
    )
  }
  if (type === 'feeder') {
    return (
      <svg viewBox="0 0 60 60" style={{ width: 60, height: 60 }}>
        <rect x="8" y="18" width="44" height="24" rx="3" fill={c.bodyFill} stroke={c.bodyStroke} strokeWidth="1.5" />
        <path d="M40 24 L50 30 L40 36" fill="none" stroke={c.bodyStroke} strokeWidth="1.5" />
        <rect x="14" y="26" width="20" height="8" rx="1" fill="#161b22" stroke={c.bodyStroke} strokeWidth="0.8" />
        <circle cx="12" cy="21" r="3" fill={c.led} />
      </svg>
    )
  }
  return null
}

export default function DeviceModal({ deviceId, devices, logs, onClose, components }) {
  const COMPS  = components || DEFAULT_COMPS
  const comp   = deviceId ? COMPS[deviceId] : null
  const device = deviceId ? devices[deviceId]    : null

  // Fermeture par Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!comp || !device) return null

  const b             = BADGE[device.state]
  const deviceLogs    = logs.filter((l) => l.deviceId === deviceId).slice(0, 6)

  return (
    // Backdrop
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(1,4,9,0.75)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 100,
        backdropFilter: 'blur(2px)',
      }}
    >
      {/* Panneau modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0d1117',
          border: `1px solid ${device.state !== 'ok' ? b.border : '#30363d'}`,
          borderRadius: 10,
          padding: 24,
          width: 420,
          maxWidth: '92vw',
          maxHeight: '85vh',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          boxShadow: `0 0 40px ${device.state === 'fault' ? '#f8514930' : device.state === 'warn' ? '#d2992220' : '#00000060'}`,
        }}
      >
        {/* ── En-tête ──────────────────────────────────────────── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ComponentIcon type={comp.type} state={device.state} />
            <div>
              <div style={{ fontFamily: 'monospace', fontSize: 18, color: '#e6edf3', fontWeight: 600 }}>
                {comp.id}
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#8b949e', marginTop: 2 }}>
                {TYPE_ICON[comp.type]} {comp.label}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: '1px solid #30363d',
              borderRadius: 4, color: '#8b949e', cursor: 'pointer',
              fontFamily: 'monospace', fontSize: 14, padding: '2px 8px',
              lineHeight: 1.4,
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Badge état ───────────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0.15}}`}</style>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 14px', borderRadius: 5,
            background: b.bg, color: b.color,
            border: `1px solid ${b.border}`,
            fontSize: 13, fontFamily: 'monospace', fontWeight: 500,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%', background: b.color,
              animation: device.state !== 'ok'
                ? `blink ${device.state === 'fault' ? '0.5s' : '1s'} ease-in-out infinite`
                : 'none',
            }} />
            {b.label}
          </div>
          {device.state !== 'ok' && (
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#484f58' }}>
              Intervention requise
            </span>
          )}
        </div>

        {/* ── Métriques ────────────────────────────────────────── */}
        <div>
          <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#484f58', marginBottom: 10 }}>
            Métriques temps réel
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {comp.metrics.map((m) => {
              const value = device.metrics?.[m.key] ?? 0
              const color = getMetricColor(comp.id, m.key, value, COMPS)
              const isAlert = color !== '#e6edf3'
              return (
                <div key={m.key} style={{
                  background: isAlert ? (color === '#f85149' ? '#1a0505' : '#1a1000') : '#161b22',
                  border: `1px solid ${isAlert ? color + '44' : '#21262d'}`,
                  borderRadius: 6, padding: '10px 12px',
                  transition: 'all 0.3s',
                }}>
                  <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#484f58', marginBottom: 4 }}>
                    {m.label}
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: 20, fontWeight: 600, color, transition: 'color 0.3s' }}>
                    {m.fmt(value)}
                    <span style={{ fontSize: 11, fontWeight: 400, color: '#484f58', marginLeft: 4 }}>
                      {m.unit}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Seuils de référence ──────────────────────────────── */}
        <div>
          <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#484f58', marginBottom: 10 }}>
            Seuils configurés
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {Object.entries(comp.thresholds).map(([key, t]) => {
              const metric = comp.metrics.find((m) => m.key === key)
              if (!metric) return null
              return (
                <div key={key} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '5px 0', borderBottom: '1px solid #161b22',
                  fontFamily: 'monospace', fontSize: 11,
                }}>
                  <span style={{ color: '#8b949e' }}>{metric.label}</span>
                  <span style={{ display: 'flex', gap: 12 }}>
                    {t.warn !== undefined && (
                      <span style={{ color: '#d29922' }}>⚠ {t.warn} {metric.unit}</span>
                    )}
                    {t.fault !== undefined && (
                      <span style={{ color: '#f85149' }}>✕ {t.fault} {metric.unit}</span>
                    )}
                    {t.warnLow !== undefined && (
                      <span style={{ color: '#d29922' }}>↓ &lt;{t.warnLow} {metric.unit}</span>
                    )}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Journal récent ───────────────────────────────────── */}
        <div>
          <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#484f58', marginBottom: 10 }}>
            Historique récent
          </div>
          {deviceLogs.length === 0 ? (
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#484f58' }}>Aucun événement enregistré</span>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {deviceLogs.map((entry) => (
                <div key={entry.id} style={{
                  display: 'grid', gridTemplateColumns: 'auto 1fr',
                  gap: '0 10px', padding: '5px 0',
                  borderBottom: '1px solid #161b22',
                  fontFamily: 'monospace', fontSize: 11,
                }}>
                  <span style={{ color: '#484f58', whiteSpace: 'nowrap' }}>{entry.time}</span>
                  <span style={{ color: STATE_COLOR[entry.state] }}>{entry.msg}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Footer ───────────────────────────────────────────── */}
        <div style={{
          borderTop: '1px solid #21262d', paddingTop: 12,
          fontFamily: 'monospace', fontSize: 10, color: '#484f58',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>Appuie sur Echap pour fermer</span>
          <span>Polling: 1.5s</span>
        </div>
      </div>
    </div>
  )
}