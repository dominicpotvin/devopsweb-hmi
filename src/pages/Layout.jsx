import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div style={{ minHeight: '100vh', background: '#010409', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px', borderBottom: '1px solid #21262d', background: '#0d1117',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span style={{
              fontSize: 16, fontFamily: 'monospace', fontWeight: 600,
              color: '#e6edf3', letterSpacing: '0.05em',
            }}>
              DevOpsWeb
            </span>
          </Link>
          <span style={{
            fontSize: 11, fontFamily: 'monospace', color: '#484f58',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            HMI Demo Lab
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {!isHome && (
            <Link to="/" style={{
              fontSize: 11, fontFamily: 'monospace', color: '#58a6ff',
              textDecoration: 'none', padding: '4px 10px', borderRadius: 4,
              border: '1px solid #1f6feb', background: '#0d1a2d',
              transition: 'all 0.15s',
            }}>
              Toutes les démos
            </Link>
          )}
          <span style={{
            fontSize: 10, fontFamily: 'monospace', color: '#3fb950',
            display: 'flex', alignItems: 'center', gap: 6, letterSpacing: '0.1em',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%', background: '#3fb950',
              animation: 'pulse 2s ease-in-out infinite',
            }} />
            LIVE
          </span>
        </div>
      </header>

      {/* Content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  )
}
