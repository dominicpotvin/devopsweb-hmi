/**
 * SawDemo.jsx — Démo Scie Radiale + Feeder
 *
 * Lame rotative animée, feeder automatique, convoyeurs entrée/sortie.
 * Même pattern que CncDemo mais avec sawConfig.
 */

import React, { useState } from 'react'
import { useMachineData }   from '../hooks/useMachineData'
import { SAW_COMPONENTS }   from '../data/sawConfig'
import SawDiagram           from '../components/SawDiagram'
import DevicePanel          from '../components/DevicePanel'
import SimulatorPanelV2     from '../components/SimulatorPanelV2'
import EventLogV2           from '../components/EventLogV2'
import DeviceModal          from '../components/DeviceModal'
import styles               from '../App.module.css'

export default function SawDemo() {
  const { devices, history, logs, setDeviceState } = useMachineData(SAW_COMPONENTS)

  const [selectedId, setSelectedId] = useState('SAW-MTR')
  const [modalId,    setModalId]    = useState(null)

  const alertCount = Object.values(devices).filter((d) => d.state !== 'ok').length

  function handleDeviceClick(deviceId) {
    setSelectedId(deviceId)
    setModalId(deviceId)
  }

  return (
    <>
      {/* ── Modal ─────────────────────────────────────────────── */}
      {modalId && (
        <DeviceModal
          deviceId={modalId}
          devices={devices}
          logs={logs}
          onClose={() => setModalId(null)}
          components={SAW_COMPONENTS}
        />
      )}

      {/* ── Status bar ────────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        gap: 12, padding: '6px 24px', borderBottom: '1px solid #21262d',
        background: '#0d1117',
      }}>
        {alertCount > 0 && (
          <span style={{
            background: '#2d0a0a', color: '#f85149',
            border: '1px solid #da3633', borderRadius: 4,
            padding: '3px 10px', fontFamily: 'monospace',
            fontSize: 11, fontWeight: 500,
          }}>
            {'\u26a0'} {alertCount} ALERTE{alertCount > 1 ? 'S' : ''}
          </span>
        )}
        <span style={{
          background: '#0d1a2d', color: '#58a6ff',
          border: '1px solid #1f6feb',
          borderRadius: 4, padding: '3px 10px',
          fontFamily: 'monospace', fontSize: 10,
        }}>
          {'\u25c8'} SIMUL\u00c9
        </span>
      </div>

      {/* ── Main ──────────────────────────────────────────────── */}
      <div className={styles.main}>
        <div className={styles.colLeft}>
          <SawDiagram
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
              components={SAW_COMPONENTS}
            />
          )}

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {Object.values(SAW_COMPONENTS).map((comp) => {
              const d = devices[comp.id]
              const isSelected = selectedId === comp.id
              const stateColor = { ok: '#3fb950', warn: '#d29922', fault: '#f85149' }[d?.state ?? 'ok']
              return (
                <button key={comp.id} onClick={() => setSelectedId(comp.id)}
                  style={{
                    flex: 1, minWidth: 50, padding: '6px 8px', borderRadius: 5, cursor: 'pointer',
                    fontFamily: 'monospace', fontSize: 9, transition: 'all 0.15s',
                    background: isSelected ? '#161b22' : '#0d1117',
                    color:      isSelected ? '#e6edf3' : '#8b949e',
                    border:    `1px solid ${isSelected ? stateColor : '#21262d'}`,
                  }}>
                  <span style={{ display: 'block', marginBottom: 2, fontSize: 9, color: stateColor }}>{'\u25cf'}</span>
                  {comp.id}
                </button>
              )
            })}
          </div>

          <SimulatorPanelV2
            devices={devices}
            onStateChange={setDeviceState}
            components={SAW_COMPONENTS}
          />
          <EventLogV2 logs={logs} />
        </div>
      </div>
    </>
  )
}
