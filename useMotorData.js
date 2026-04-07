/**
 * useMotorData.js
 *
 * Hook React qui gère :
 *  - L'état courant du moteur (ok / warn / fault)
 *  - Les métriques en temps réel (simulées ici)
 *  - Le journal des événements
 *  - La fonction pour changer l'état manuellement (simulateur)
 *
 * Pour brancher sur un vrai backend :
 *  → Remplacer le setInterval par un fetch() ou un WebSocket
 *  → Exemple WebSocket commenté en bas du fichier
 */

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  SIMULATED_VALUES,
  LOG_MESSAGES,
  STATE_LABELS,
} from '../data/motorConfig'

const POLL_INTERVAL_MS = 1500
const MAX_LOG_ENTRIES  = 8

function getTimestamp() {
  return new Date().toLocaleTimeString('fr-CA', {
    hour:   '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export function useMotorData() {
  const [motorState, setMotorState] = useState('ok')
  const [metrics, setMetrics]       = useState({
    speed:   12450,
    temp:    42,
    current: 4.2,
    vib:     0.8,
  })
  const [logs, setLogs] = useState([
    {
      id:    Date.now(),
      time:  getTimestamp(),
      msg:   LOG_MESSAGES['ok'],
      state: 'ok',
    },
  ])

  // Ref pour accéder à motorState dans le setInterval sans re-créer l'interval
  const motorStateRef = useRef(motorState)
  motorStateRef.current = motorState

  // ─── Polling des métriques ──────────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      const sim = SIMULATED_VALUES[motorStateRef.current]
      setMetrics({
        speed:   sim.speed(),
        temp:    sim.temp(),
        current: sim.current(),
        vib:     sim.vib(),
      })
    }, POLL_INTERVAL_MS)

    return () => clearInterval(interval)
  }, [])

  // ─── Changer l'état (simulateur / boutons) ──────────────────────────────────
  const changeState = useCallback((newState) => {
    if (newState === motorStateRef.current) return

    setMotorState(newState)

    // Appliquer immédiatement les métriques du nouvel état
    const sim = SIMULATED_VALUES[newState]
    setMetrics({
      speed:   sim.speed(),
      temp:    sim.temp(),
      current: sim.current(),
      vib:     sim.vib(),
    })

    // Ajouter une entrée au journal
    setLogs((prev) => {
      const entry = {
        id:    Date.now(),
        time:  getTimestamp(),
        msg:   LOG_MESSAGES[newState],
        state: newState,
      }
      return [entry, ...prev].slice(0, MAX_LOG_ENTRIES)
    })
  }, [])

  return {
    motorState,
    stateLabel: STATE_LABELS[motorState],
    metrics,
    logs,
    changeState,
  }
}

/*
 * ─── TODO : Remplacement WebSocket ───────────────────────────────────────────
 *
 * Pour connecter un vrai PLC ou backend OPC-UA / MQTT via WebSocket :
 *
 * useEffect(() => {
 *   const ws = new WebSocket('ws://localhost:8080/motor/MTR-01')
 *
 *   ws.onmessage = (event) => {
 *     const data = JSON.parse(event.data)
 *     // data = { state: 'warn', speed: 11200, temp: 78, current: 6.8, vib: 2.4 }
 *     setMotorState(data.state)
 *     setMetrics({
 *       speed:   data.speed,
 *       temp:    data.temp,
 *       current: data.current,
 *       vib:     data.vib,
 *     })
 *   }
 *
 *   ws.onerror = () => setMotorState('fault')
 *
 *   return () => ws.close()
 * }, [])
 */
