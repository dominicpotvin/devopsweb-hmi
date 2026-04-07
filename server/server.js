/**
 * server.js
 *
 * Serveur WebSocket qui simule un PLC / gateway IIoT.
 *
 * Protocole (JSON) :
 *
 *   Serveur → Client (broadcast toutes les POLL_MS) :
 *   {
 *     type: 'snapshot',
 *     timestamp: '2026-04-07T...',
 *     devices: {
 *       'MTR-01':  { id, state, metrics: { speed, temp, current, vib } },
 *       'CONV-IN': { id, state, metrics: { speed, current, temp, load } }
 *     }
 *   }
 *
 *   Client → Serveur (commande) :
 *   { type: 'set_state', deviceId: 'MTR-01', state: 'warn' }
 *
 *   Serveur → Client (confirmation) :
 *   { type: 'ack', deviceId: 'MTR-01', state: 'warn', ok: true }
 *
 * Démarrage :
 *   cd server && npm install && npm run dev
 */

const { WebSocketServer } = require('ws')
const { getSnapshot, setComponentState } = require('./machine')

const PORT     = 8080
const POLL_MS  = 1500

const wss = new WebSocketServer({ port: PORT })

console.log(`[WS] Serveur démarré sur ws://localhost:${PORT}`)
console.log(`[WS] Broadcast toutes les ${POLL_MS}ms`)

// ─── Connexion d'un client ────────────────────────────────────────────────────
wss.on('connection', (ws, req) => {
  const clientIp = req.socket.remoteAddress
  console.log(`[WS] Client connecté : ${clientIp}`)

  // Envoyer un snapshot immédiat à la connexion
  send(ws, getSnapshot())

  // Recevoir les commandes du client
  ws.on('message', (raw) => {
    let msg
    try {
      msg = JSON.parse(raw.toString())
    } catch {
      console.warn('[WS] Message invalide (non-JSON)')
      return
    }

    if (msg.type === 'set_state') {
      const result = setComponentState(msg.deviceId, msg.state)
      send(ws, {
        type:     'ack',
        deviceId: msg.deviceId,
        state:    msg.state,
        ok:       result.ok,
        error:    result.error ?? null,
      })

      // Broadcast immédiat du nouvel état à tous les clients
      broadcast(getSnapshot())
    }
  })

  ws.on('close', () => {
    console.log(`[WS] Client déconnecté : ${clientIp}`)
  })

  ws.on('error', (err) => {
    console.error(`[WS] Erreur client : ${err.message}`)
  })
})

// ─── Broadcast périodique ─────────────────────────────────────────────────────
setInterval(() => {
  broadcast(getSnapshot())
}, POLL_MS)

// ─── Helpers ──────────────────────────────────────────────────────────────────
function send(ws, payload) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(payload))
  }
}

function broadcast(payload) {
  const json = JSON.stringify(payload)
  wss.clients.forEach((client) => {
    if (client.readyState === client.OPEN) {
      client.send(json)
    }
  })
}

wss.on('error', (err) => {
  console.error(`[WS] Erreur serveur : ${err.message}`)
})