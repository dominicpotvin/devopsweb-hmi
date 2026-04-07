/**
 * useMachineDataWS.js
 *
 * Version WebSocket de useMachineData.
 * Même interface publique → drop-in replacement dans App.jsx.
 *
 * Différences avec useMachineData (polling simulé) :
 *  - Les données viennent du serveur WebSocket (server/server.js)
 *  - setDeviceState envoie une commande JSON au serveur
 *  - Expose wsStatus pour afficher l'état de connexion dans le header
 *
 * Usage dans App.jsx :
 *   import { useMachineDataWS } from './hooks/useMachineDataWS'
 *   const { devices, history, logs, setDeviceState, wsStatus } = useMachineDataWS()
 */

import { useState, useCallback, useRef } from 'react'
import { useWebSocket }  from './useWebSocket'
import { COMPONENTS }    from '../data/machineConfig'

const MAX_LOG      = 12
const HISTORY_SIZE = 40

function timestamp() {
  return new Date().toLocaleTimeString('fr-CA', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  })
}

function buildInitialHistory() {
  const h = {}
  Object.values(COMPONENTS).forEach((comp) => {
    h[comp.id] = {}
    comp.metrics.forEach((m) => { h[comp.id][m.key] = [] })
  })
  return h
}

const LOG_MESSAGES = {
  ok:    (id) => `${id} — retour en état normal`,
  warn:  (id) => `${id} — anomalie détectée`,
  fault: (id) => `${id} — défaut critique`,
}

export function useMachineDataWS() {
  const [devices, setDevices] = useState({})
  const [history, setHistory] = useState(buildInitialHistory)
  const [logs,    setLogs]    = useState([])

  const prevStatesRef = useRef({})   // pour détecter les changements d'état

  // ─── Réception d'un snapshot depuis le serveur ──────────────────────────
  const handleMessage = useCallback((msg) => {
    if (msg.type !== 'snapshot') return

    const incoming = msg.devices   // { 'MTR-01': { id, state, metrics }, ... }

    // Détecter les changements d'état → ajouter au journal
    Object.entries(incoming).forEach(([id, dev]) => {
      const prev = prevStatesRef.current[id]
      if (prev !== undefined && prev !== dev.state) {
        setLogs((l) => [{
          id:       Date.now() + id,
          time:     timestamp(),
          msg:      LOG_MESSAGES[dev.state]?.(id) ?? `${id} → ${dev.state}`,
          state:    dev.state,
          deviceId: id,
        }, ...l].slice(0, MAX_LOG))
      }
      prevStatesRef.current[id] = dev.state
    })

    // Mise à jour des devices
    setDevices(incoming)

    // Mise à jour de l'historique
    setHistory((prev) => {
      const next = { ...prev }
      Object.entries(incoming).forEach(([id, dev]) => {
        if (!next[id]) next[id] = {}
        const comp = COMPONENTS[id]
        if (!comp) return
        comp.metrics.forEach((m) => {
          const val = dev.metrics?.[m.key]
          if (val === undefined) return
          const arr = prev[id]?.[m.key] ?? []
          next[id] = { ...next[id], [m.key]: [...arr, val].slice(-HISTORY_SIZE) }
        })
      })
      return next
    })
  }, [])

  const { status: wsStatus, send } = useWebSocket({ onMessage: handleMessage })

  // ─── Envoyer une commande d'état au serveur ──────────────────────────────
  const setDeviceState = useCallback((deviceId, newState) => {
    send({ type: 'set_state', deviceId, state: newState })
  }, [send])

  return { devices, history, logs, setDeviceState, wsStatus }
}