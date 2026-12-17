/**
 * useWebSocket.js
 *
 * Hook de connexion WebSocket avec :
 *  - Reconnexion automatique (backoff exponentiel)
 *  - Statut de connexion exposé (connecting / connected / disconnected)
 *  - Callback onMessage pour traiter les messages entrants
 *  - Fonction send() pour envoyer des commandes au serveur
 */

import { useState, useEffect, useRef, useCallback } from 'react'

const WS_URL = import.meta.env.VITE_WS_URL ||
  `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/ws`
const RECONNECT_MS  = [1000, 2000, 5000, 10000]   // délais croissants

export function useWebSocket({ onMessage }) {
  const [status, setStatus]   = useState('connecting')  // connecting | connected | disconnected
  const wsRef                 = useRef(null)
  const retryRef              = useRef(0)
  const unmountedRef          = useRef(false)

  const connect = useCallback(() => {
    if (unmountedRef.current) return

    setStatus('connecting')
    const ws = new WebSocket(WS_URL)
    wsRef.current = ws

    ws.onopen = () => {
      console.log('[WS] Connecté au serveur')
      setStatus('connected')
      retryRef.current = 0   // reset le compteur de retry
    }

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        onMessage?.(data)
      } catch {
        console.warn('[WS] Message non-JSON reçu')
      }
    }

    ws.onclose = () => {
      if (unmountedRef.current) return
      console.warn('[WS] Connexion fermée — tentative de reconnexion...')
      setStatus('disconnected')

      const delay = RECONNECT_MS[Math.min(retryRef.current, RECONNECT_MS.length - 1)]
      retryRef.current += 1
      setTimeout(connect, delay)
    }

    ws.onerror = (err) => {
      console.error('[WS] Erreur :', err.message ?? err)
      ws.close()
    }
  }, [onMessage])

  useEffect(() => {
    unmountedRef.current = false
    connect()
    return () => {
      unmountedRef.current = true
      wsRef.current?.close()
    }
  }, [connect])

  // Envoyer une commande au serveur
  const send = useCallback((payload) => {
    const ws = wsRef.current
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload))
    } else {
      console.warn('[WS] Tentative d\'envoi sans connexion active')
    }
  }, [])

  return { status, send }
}