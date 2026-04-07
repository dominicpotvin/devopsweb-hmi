/**
 * SimulatorPanel.jsx
 *
 * Panneau de simulation pour le développement / démo.
 * Permet de forcer l'état du moteur à ok / warn / fault.
 *
 * À RETIRER en production — remplacer par les données du vrai PLC.
 */

import React from 'react'
import styles from './SimulatorPanel.module.css'

const BUTTONS = [
  { state: 'ok',    label: '▶  Normal',  activeClass: 'activeOk' },
  { state: 'warn',  label: '⚠  Warning', activeClass: 'activeWarn' },
  { state: 'fault', label: '✕  Fault',   activeClass: 'activeFault' },
]

export default function SimulatorPanel({ motorState, onStateChange }) {
  return (
    <div className={styles.card}>
      <span className={styles.title}>Simulateur</span>
      <span className={styles.subtitle}>Forcer l'état du moteur</span>

      <div className={styles.btnGroup}>
        {BUTTONS.map((btn) => {
          const isActive = motorState === btn.state
          return (
            <button
              key={btn.state}
              className={`${styles.btn} ${isActive ? styles[btn.activeClass] : ''}`}
              onClick={() => onStateChange(btn.state)}
            >
              {btn.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
