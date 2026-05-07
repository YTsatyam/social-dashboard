// src/components/layout/Topbar.jsx
import { Sun, Moon, Bell, Menu, RefreshCw } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/':          'Dashboard',
  '/analytics': 'Analytics',
  '/posts':     'Posts',
  '/settings':  'Settings',
}

export default function Topbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()

  const iconBtn = {
    width: 36, height: 36,
    borderRadius: 'var(--radius-sm)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    transition: 'all var(--transition)',
  }

  return (
    <header style={{
      height: 64,
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 12,
      position: 'sticky',
      top: 0,
      zIndex: 30,
    }}>
      <button
        onClick={onMenuClick}
        className="topbar-menu-btn"
        style={{ ...iconBtn, display: 'none' }}
      >
        <Menu size={20} />
      </button>

      <h1 style={{
        fontSize: 17, fontWeight: 600,
        color: 'var(--text-primary)',
        letterSpacing: '-0.3px',
        flex: 1,
      }}>
        {PAGE_TITLES[pathname] || 'Dashboard'}
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button style={iconBtn} title="Refresh" onClick={() => window.location.reload()}>
          <RefreshCw size={15} strokeWidth={1.8} />
        </button>

        <button onClick={toggleTheme} title="Toggle theme" style={iconBtn}>
          {theme === 'dark'
            ? <Sun  size={15} strokeWidth={1.8} />
            : <Moon size={15} strokeWidth={1.8} />}
        </button>

        <button style={{ ...iconBtn, position: 'relative' }}>
          <Bell size={15} strokeWidth={1.8} />
          <span style={{
            position: 'absolute', top: 7, right: 7,
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--accent)',
            border: '1.5px solid var(--bg-surface)',
          }} />
        </button>

        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #00d4ff, #a78bfa)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#fff',
          cursor: 'pointer', marginLeft: 4, flexShrink: 0,
        }}>
          A
        </div>
      </div>
    </header>
  )
}
