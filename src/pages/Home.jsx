import React from 'react'
import { Link } from 'react-router-dom'
import { DEMOS } from '../data/demoRegistry'

const ICONS = {
  cnc: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="32" width="36" height="6" rx="1" opacity="0.4" />
      <rect x="10" y="14" width="28" height="18" rx="1" fill="none" />
      <line x1="18" y1="14" x2="18" y2="8" />
      <line x1="30" y1="14" x2="30" y2="8" />
      <line x1="14" y1="8" x2="34" y2="8" />
      <circle cx="24" cy="23" r="4" />
      <line x1="24" y1="19" x2="24" y2="14" strokeDasharray="2 2" />
    </svg>
  ),
  printer: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="12" y="6" width="24" height="36" rx="2" />
      <rect x="16" y="34" width="16" height="8" rx="1" opacity="0.4" />
      <line x1="24" y1="6" x2="24" y2="20" />
      <line x1="20" y1="10" x2="28" y2="10" />
      <circle cx="24" cy="22" r="2" />
      <path d="M20 28 h8" strokeDasharray="2 2" />
    </svg>
  ),
  saw: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="24" r="10" />
      <circle cx="20" cy="24" r="3" />
      <path d="M20 14 L22 17 M20 34 L18 31 M10 24 L13 22 M30 24 L27 26 M12.9 16.9 L15.5 18.8 M27.1 31.1 L24.5 29.2" />
      <rect x="32" y="18" width="12" height="12" rx="1" opacity="0.4" />
      <line x1="30" y1="24" x2="32" y2="24" />
    </svg>
  ),
  conveyor: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="28" x2="42" y2="28" />
      <circle cx="10" cy="32" r="4" />
      <circle cx="38" cy="32" r="4" />
      <line x1="14" y1="32" x2="34" y2="32" />
      <rect x="16" y="20" width="10" height="8" rx="1" opacity="0.4" />
      <path d="M8 28 L8 32 M40 28 L40 32" />
    </svg>
  ),
  line: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="20" x2="20" y2="20" />
      <line x1="28" y1="14" x2="44" y2="14" />
      <line x1="28" y1="26" x2="44" y2="26" />
      <circle cx="8" cy="24" r="3" />
      <circle cx="16" cy="24" r="3" />
      <circle cx="32" cy="18" r="3" />
      <circle cx="40" cy="18" r="3" />
      <circle cx="32" cy="30" r="3" />
      <circle cx="40" cy="30" r="3" />
      <path d="M20 20 L24 20 L28 14 M24 20 L28 26" />
      <rect x="12" y="14" width="6" height="6" rx="1" opacity="0.4" />
    </svg>
  ),
}

export default function Home() {
  return (
    <div style={{ padding: '40px 24px', maxWidth: 1100, margin: '0 auto' }}>

      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <h1 style={{
          fontSize: 28, fontWeight: 600, color: '#e6edf3',
          fontFamily: 'var(--font-mono)', letterSpacing: '0.04em',
        }}>
          HMI Demo Lab
        </h1>
        <p style={{
          fontSize: 13, color: '#8b949e', marginTop: 8,
          fontFamily: 'var(--font-mono)',
        }}>
          Interfaces machine industrielles en temps réel — React + SVG + WebSocket
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 16,
      }}>
        {DEMOS.map((demo) => (
          <DemoCard key={demo.id} demo={demo} />
        ))}
      </div>

      <footer style={{
        marginTop: 60, paddingTop: 20,
        borderTop: '1px solid #21262d', textAlign: 'center',
      }}>
        <span style={{ fontSize: 11, color: '#484f58', fontFamily: 'var(--font-mono)' }}>
          GestEase Technologie Inc. — devopsweb.dev
        </span>
      </footer>
    </div>
  )
}

function DemoCard({ demo }) {
  const isLive = demo.status === 'live'

  const card = (
    <div style={{
      background: '#0d1117',
      border: `1px solid ${isLive ? '#238636' : '#21262d'}`,
      borderRadius: 8,
      padding: 24,
      cursor: isLive ? 'pointer' : 'default',
      opacity: isLive ? 1 : 0.55,
      transition: 'all 0.2s ease',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}
    onMouseEnter={(e) => {
      if (isLive) {
        e.currentTarget.style.borderColor = '#3fb950'
        e.currentTarget.style.background = '#0d1117e6'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }
    }}
    onMouseLeave={(e) => {
      if (isLive) {
        e.currentTarget.style.borderColor = '#238636'
        e.currentTarget.style.background = '#0d1117'
        e.currentTarget.style.transform = 'translateY(0)'
      }
    }}
    >
      {/* Icon + Badge row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: 44, height: 44, color: isLive ? '#58a6ff' : '#484f58' }}>
          {ICONS[demo.icon]}
        </div>
        <span style={{
          fontSize: 9,
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '3px 8px',
          borderRadius: 4,
          background: isLive ? '#0d2818' : '#161b22',
          color: isLive ? '#3fb950' : '#484f58',
          border: `1px solid ${isLive ? '#238636' : '#30363d'}`,
        }}>
          {isLive ? 'LIVE' : 'BIENTOT'}
        </span>
      </div>

      {/* Title */}
      <h2 style={{
        fontSize: 16, fontWeight: 600, color: '#e6edf3',
        fontFamily: 'var(--font-mono)',
      }}>
        {demo.title}
      </h2>

      {/* Description */}
      <p style={{ fontSize: 12, color: '#8b949e', lineHeight: 1.5 }}>
        {demo.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
        {demo.tags.map((tag) => (
          <span key={tag} style={{
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            padding: '2px 7px',
            borderRadius: 3,
            background: '#161b22',
            color: '#8b949e',
            border: '1px solid #21262d',
          }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )

  if (isLive) {
    return <Link to={`/demo/${demo.id}`} style={{ textDecoration: 'none' }}>{card}</Link>
  }
  return card
}
