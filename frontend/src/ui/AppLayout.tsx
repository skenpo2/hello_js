import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

export function AppLayout(): JSX.Element {
  const loc = useLocation()
  return (
    <div style={{ fontFamily: 'Inter, system-ui, Arial, sans-serif', color: '#111', minHeight: '100vh', display: 'grid', gridTemplateRows: '56px 1fr' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', borderBottom: '1px solid #eee' }}>
        <div style={{ fontWeight: 700 }}>Valo AI Dashboard</div>
        <nav style={{ display: 'flex', gap: 12 }}>
          <Link to="/" style={{ color: loc.pathname === '/' ? '#111' : '#666' }}>Overview</Link>
          <Link to="/numbers" style={{ color: loc.pathname.startsWith('/numbers') ? '#111' : '#666' }}>Numbers</Link>
          <Link to="/broadcast" style={{ color: loc.pathname.startsWith('/broadcast') ? '#111' : '#666' }}>Broadcast</Link>
        </nav>
      </header>
      <main style={{ padding: 16 }}>
        <Outlet />
      </main>
    </div>
  )
}
