/**
 * useMachineData.js — v2
 *
 * Ajout de l'historique des métriques (sparkline — feature C).
 * history : { 'MTR-01': { temp: [42, 43, 41, ...] }, 'CONV-IN': { temp: [...] } }
 * Chaque métrique numérique garde les 40 dernières valeurs.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { COMPONENTS } from '../data/machineConfig'

const POLL_MS      = 1500
const MAX_LOG      = 12
const HISTORY_SIZE = 40   // nombre de points conservés par métrique

function timestamp() {
  return new Date().toLocaleTimeString('fr-CA', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  })
}

function buildInit(comps) {
  const devices = {}
  Object.values(comps).forEach((comp) => {
    const sim = comp.simulate.ok
    devices[comp.id] = {
      state:   'ok',
      metrics: Object.fromEntries(Object.keys(sim).map((k) => [k, sim[k]()])),
    }
  })
  return devices
}

function buildHist(comps) {
  const history = {}
  Object.values(comps).forEach((comp) => {
    history[comp.id] = {}
    comp.metrics.forEach((m) => {
      history[comp.id][m.key] = []
    })
  })
  return history
}

export function useMachineData(componentsConfig) {
  const COMPS = componentsConfig || COMPONENTS
  const [devices, setDevices]   = useState(() => buildInit(COMPS))
  const [history, setHistory]   = useState(() => buildHist(COMPS))
  const [logs,    setLogs]      = useState(() =>
    Object.values(COMPS).map((comp) => ({
      id:       Date.now() + comp.id,
      time:     timestamp(),
      msg:      comp.logMessages.ok,
      state:    'ok',
      deviceId: comp.id,
    }))
  )

  const devicesRef = useRef(devices)
  devicesRef.current = devices

  // ─── Polling ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices((prev) => {
        const next = { ...prev }
        const historyUpdates = {}

        Object.values(COMPS).forEach((comp) => {
          const currentState = prev[comp.id].state
          const sim          = comp.simulate[currentState]
          const newMetrics   = Object.fromEntries(
            Object.keys(sim).map((k) => [k, sim[k]()])
          )
          next[comp.id] = { ...prev[comp.id], metrics: newMetrics }
          historyUpdates[comp.id] = newMetrics
        })

        // Mise à jour de l'historique (hors setDevices pour rester propre)
        setHistory((prevHistory) => {
          const nextHistory = { ...prevHistory }
          Object.values(COMPS).forEach((comp) => {
            nextHistory[comp.id] = { ...prevHistory[comp.id] }
            comp.metrics.forEach((m) => {
              const val  = historyUpdates[comp.id]?.[m.key]
              if (val === undefined) return
              const prev = prevHistory[comp.id]?.[m.key] ?? []
              nextHistory[comp.id][m.key] = [...prev, val].slice(-HISTORY_SIZE)
            })
          })
          return nextHistory
        })

        return next
      })
    }, POLL_MS)
    return () => clearInterval(interval)
  }, [])

  // ─── Changer l'état d'un composant ────────────────────────────────────────
  const setDeviceState = useCallback((deviceId, newState) => {
    const comp = COMPS[deviceId]
    if (!comp) return
    if (devicesRef.current[deviceId]?.state === newState) return

    const sim = comp.simulate[newState]
    setDevices((prev) => ({
      ...prev,
      [deviceId]: {
        state:   newState,
        metrics: Object.fromEntries(Object.keys(sim).map((k) => [k, sim[k]()])),
      },
    }))

    setLogs((prev) => [{
      id:       Date.now(),
      time:     timestamp(),
      msg:      comp.logMessages[newState],
      state:    newState,
      deviceId: deviceId,
    }, ...prev].slice(0, MAX_LOG))
  }, [])

  return { devices, history, logs, setDeviceState }
}