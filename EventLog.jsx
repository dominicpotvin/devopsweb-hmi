/**
 * EventLog.jsx
 *
 * Affiche les derniers événements du moteur en ordre chronologique inverse.
 * Dans un vrai système : brancher sur un endpoint REST ou un flux SSE.
 */

import React from 'react'
import styles from './EventLog.module.css'

const LOG_STATE_CLASS = {
  ok:    styles.logOk,
  warn:  styles.logWarn,
  fault: styles.logFault,
}

export default function EventLog({ logs }) {
  return (
    <div className={styles.card}>
      <span className={styles.title}>Journal événements</span>

      <div className={styles.list}>
        {logs.length === 0 && (
          <span className={styles.empty}>Aucun événement</span>
        )}
        {logs.map((entry) => (
          <div
            key={entry.id}
            className={`${styles.entry} ${LOG_STATE_CLASS[entry.state] ?? ''}`}
          >
            <span className={styles.ts}>{entry.time}</span>
            <span className={styles.msg}>{entry.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
