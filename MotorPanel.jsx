/**
 * MotorPanel.jsx
 *
 * Panneau latéral affichant :
 *  - Badge d'état (ok / warn / fault) avec LED animée
 *  - Métriques en temps réel (vitesse, température, courant, vibration)
 *  - Code couleur sur chaque valeur selon les seuils
 */

import React from 'react'
import { THRESHOLDS } from '../data/motorConfig'
import styles from './MotorPanel.module.css'

const BADGE_CONFIG = {
  ok:    { label: 'NORMAL',  cls: styles.badgeOk },
  warn:  { label: 'WARNING', cls: styles.badgeWarn },
  fault: { label: 'FAULT',   cls: styles.badgeFault },
}

function getMetricClass(key, value, styles) {
  const t = THRESHOLDS[key]
  if (!t) return ''
  if (t.fault !== undefined && value >= t.fault) return styles.metricFault
  if (t.warn  !== undefined && value >= t.warn)  return styles.metricWarn
  if (t.warnLow !== undefined && value < t.warnLow && value > 0) return styles.metricWarn
  return ''
}

export default function MotorPanel({ motorState, metrics }) {
  const badge = BADGE_CONFIG[motorState]

  const rows = [
    { key: 'speed',   label: 'Vitesse',     value: metrics.speed,   unit: 'rpm',  decimals: 0 },
    { key: 'temp',    label: 'Température', value: metrics.temp,    unit: '°C',   decimals: 0 },
    { key: 'current', label: 'Courant',     value: metrics.current, unit: 'A',    decimals: 1 },
    { key: 'vib',     label: 'Vibration',   value: metrics.vib,     unit: 'mm/s', decimals: 1 },
  ]

  return (
    <div className={styles.card}>
      <span className={styles.title}>MTR-01 — Broche</span>

      <div className={`${styles.badge} ${badge.cls}`}>
        <span className={styles.dot} />
        {badge.label}
      </div>

      <div className={styles.metricList}>
        {rows.map((row) => {
          const colorClass = getMetricClass(row.key, row.value, styles)
          const formatted = row.decimals === 0
            ? row.value.toLocaleString('fr-CA')
            : row.value.toFixed(row.decimals)
          return (
            <div key={row.key} className={styles.metricRow}>
              <span className={styles.metricLabel}>{row.label}</span>
              <span className={`${styles.metricValue} ${colorClass}`}>
                {formatted} {row.unit}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
