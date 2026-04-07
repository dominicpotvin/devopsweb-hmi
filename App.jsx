/**
 * App.jsx
 *
 * Composant racine.
 * Orchestre les 4 composants enfants via le hook useMotorData.
 *
 * Layout :
 *   ┌─────────────────────────────┬──────────────────┐
 *   │       CncDiagram            │   MotorPanel     │
 *   │       (SVG machine)         │   SimulatorPanel │
 *   │                             │   EventLog       │
 *   └─────────────────────────────┴──────────────────┘
 */

import React from 'react'
import { useMotorData }    from './hooks/useMotorData'
import CncDiagram          from './components/CncDiagram'
import MotorPanel          from './components/MotorPanel'
import SimulatorPanel      from './components/SimulatorPanel'
import EventLog            from './components/EventLog'
import styles              from './App.module.css'

export default function App() {
  const { motorState, metrics, logs, changeState } = useMotorData()

  function handleMotorClick() {
    // Au clic sur le moteur dans le SVG :
    // Pour l'instant → log dans la console
    // TODO : ouvrir un modal de détail / historique
    console.log('[HMI] Moteur MTR-01 sélectionné — état:', motorState)
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.logo}>DevOpsWeb</span>
          <span className={styles.logoSub}>HMI — CNC Monitor</span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.liveIndicator}>
            <span className={styles.liveDot} />
            LIVE
          </span>
        </div>
      </header>

      <main className={styles.main}>
        {/* Colonne gauche — schéma SVG */}
        <div className={styles.colLeft}>
          <CncDiagram
            motorState={motorState}
            onMotorClick={handleMotorClick}
          />
        </div>

        {/* Colonne droite — panneaux */}
        <div className={styles.colRight}>
          <MotorPanel
            motorState={motorState}
            metrics={metrics}
          />
          <SimulatorPanel
            motorState={motorState}
            onStateChange={changeState}
          />
          <EventLog logs={logs} />
        </div>
      </main>
    </div>
  )
}
