/**
 * App.jsx — v5
 *
 * Switch simulé / WebSocket via la variable USE_WEBSOCKET.
 * Mettre USE_WEBSOCKET = true une fois le serveur démarré.
 */

import React, { useState } from 'react'
import { useMachineData }    from './hooks/useMachineData'
import { useMachineDataWS }  from './hooks/useMachineDataWS'
import { COMPONENTS }        from './data/machineConfig'
import CncDiagramV2          from './components/CncDiagramV2'
import DevicePanel           from './components/DevicePanel'
import SimulatorPanelV2      from './components/SimulatorPanelV2'
import EventLogV2            from './components/EventLogV2'
import DeviceModal           from './components/DeviceModal'
import styles                from './App.module.css'

// ─── SWITCH ICI ───────────────────────────────────────────────────────────────
// false = données simulées dans le navigateur (pas de serveur requis)
// true  = données réelles depuis ws://localhost:8080
const USE_WEBSOCKET = false
// ─────────────────────────────────────────────────────────────────────────────

const STATUS_STYLE = {
  connected:    { bg: '#0d2818', color: '#3fb950', border: '#238636', label: '⬤ WS CONNECTÉ'    },
  connecting:   { bg: '#161b22', color: '#8b949e', border: '#30363d', label: '○ WS CONNEXION...' },
  disconnected: { bg: '#2d0a0a', color: '#f85149', border: '#da3633', label: '⬤ WS DÉCONNECTÉ'  },
  simulated:    { bg: '#0d1a2d', color: '#58a6ff', border: '#1f6feb', label: '◈ SIMULÉ'          },
}

// Hook wrapper pour éviter les hooks conditionnels
function useSimulated() {
  return { ...useMachineData(), wsStatus: 'simulated' }
}
function useWS() {
  return useMachineDataWS()
}

export default function App() {
  const dataHook = USE_WEBSOCKET ? useWS() : useSimulated()
  const { devices, history, logs, setDeviceState, wsStatus } = dataHook

  const [selectedId, setSelectedId] = useState('MTR-01')
  const [modalId,    setModalId]    = useState(null)

  const alertCount = Object.values(devices).filter((d) => d.state !== 'ok').length
  const connStyle  = STATUS_STYLE[wsStatus] ?? STATUS_STYLE.simulated

  function handleDeviceClick(deviceId) {
    setSelectedId(deviceId)
    setModalId(deviceId)
  }

  return (
    <div className={styles.app}>

      {/* ── Modal ─────────────────────────────────────────────── */}
      {modalId && (
        <DeviceModal
          deviceId={modalId}
          devices={devices}
          logs={logs}
          onClose={() => setModalId(null)}
        />
      )}

      {/* ── Header ────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.logo}>DevOpsWeb</span>
          <span className={styles.logoSub}>HMI — CNC Monitor</span>
        </div>
        <div className={styles.headerRight}>

          {/* Badge alertes */}
          {alertCount > 0 && (
            <span style={{
              background: '#2d0a0a', color: '#f85149',
              border: '1px solid #da3633', borderRadius: 4,
              padding: '3px 10px', fontFamily: 'monospace',
              fontSize: 11, fontWeight: 500,
            }}>
              ⚠ {alertCount} ALERTE{alertCount > 1 ? 'S' : ''}
            </span>
          )}

          {/* Badge connexion WS */}
          <span style={{
            background: connStyle.bg, color: connStyle.color,
            border: `1px solid ${connStyle.border}`,
            borderRadius: 4, padding: '3px 10px',
            fontFamily: 'monospace', fontSize: 10,
          }}>
            {connStyle.label}
          </span>

          <span className={styles.liveIndicator}>
            <span className={styles.liveDot} />
            LIVE
          </span>
        </div>
      </header>

      {/* ── Main ──────────────────────────────────────────────── */}
      <main className={styles.main}>

        <div className={styles.colLeft}>
          <CncDiagramV2
            devices={devices}
            onDeviceClick={handleDeviceClick}
          />
        </div>

        <div className={styles.colRight}>

          {selectedId && devices[selectedId] && (
            <DevicePanel
              deviceId={selectedId}
              state={devices[selectedId].state}
              metrics={devices[selectedId].metrics}
              history={history}
            />
          )}

          <div style={{ display: 'flex', gap: 6 }}>
            {Object.values(COMPONENTS).map((comp) => {
              const d = devices[comp.id]
              const isSelected  = selectedId === comp.id
              const stateColor  = { ok: '#3fb950', warn: '#d29922', fault: '#f85149' }[d?.state ?? 'ok']
              return (
                <button key={comp.id} onClick={() => setSelectedId(comp.id)}
                  style={{
                    flex: 1, padding: '6px 8px', borderRadius: 5, cursor: 'pointer',
                    fontFamily: 'monospace', fontSize: 10, transition: 'all 0.15s',
                    background: isSelected ? '#161b22' : '#0d1117',
                    color:      isSelected ? '#e6edf3' : '#8b949e',
                    border:    `1px solid ${isSelected ? stateColor : '#21262d'}`,
                  }}>
                  <span style={{ display: 'block', marginBottom: 2, fontSize: 9, color: stateColor }}>●</span>
                  {comp.id}
                </button>
              )
            })}
          </div>

          <SimulatorPanelV2 devices={devices} onStateChange={setDeviceState} />
          <EventLogV2 logs={logs} />
        </div>
      </main>
    </div>
  )
}