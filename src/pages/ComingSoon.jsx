import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { DEMOS } from '../data/demoRegistry'

export default function ComingSoon() {
  const { id } = useParams()
  const demo = DEMOS.find((d) => d.id === id)

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: 'calc(100vh - 56px)',
      padding: 40, textAlign: 'center',
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 12,
        background: '#161b22', border: '1px solid #30363d',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 36, marginBottom: 24,
      }}>
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#484f58" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      </div>

      <h1 style={{
        fontSize: 22, fontWeight: 600, color: '#e6edf3',
        fontFamily: 'var(--font-mono)', marginBottom: 8,
      }}>
        {demo?.title ?? 'Démo inconnue'}
      </h1>

      <p style={{
        fontSize: 13, color: '#8b949e', maxWidth: 400,
        fontFamily: 'var(--font-mono)', marginBottom: 8,
      }}>
        {demo?.description ?? ''}
      </p>

      <span style={{
        fontSize: 11, fontFamily: 'var(--font-mono)',
        padding: '4px 12px', borderRadius: 4,
        background: '#161b22', color: '#d29922',
        border: '1px solid #3d2e00', marginBottom: 32,
      }}>
        En développement
      </span>

      <Link to="/" style={{
        fontSize: 12, fontFamily: 'var(--font-mono)', color: '#58a6ff',
        textDecoration: 'none', padding: '6px 16px', borderRadius: 5,
        border: '1px solid #1f6feb', background: '#0d1a2d',
      }}>
        Retour aux démos
      </Link>
    </div>
  )
}
