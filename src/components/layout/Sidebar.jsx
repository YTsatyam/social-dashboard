// src/components/layout/Sidebar.jsx
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, BarChart2, FileText,
  Settings, Zap, X,
} from 'lucide-react'
import { NAV_ITEMS } from '../../data/mockData'

const ICON_MAP = { LayoutDashboard, BarChart2, FileText, Settings }

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 40, display: 'none',
          }}
        />
      )}

      <aside
        className={`sidebar${isOpen ? ' open' : ''}`}
        style={{
          width: 'var(--sidebar-w)',
          minHeight: '100vh',
          background: 'var(--bg-surface)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          padding: '0 0 24px',
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '22px 20px 22px',
          borderBottom: '1px solid var(--border)',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Zap size={16} color="#070d1a" strokeWidth={2.5} />
          </div>
          <span style={{
            fontWeight: 600, fontSize: 15,
            letterSpacing: '-0.3px',
            color: 'var(--text-primary)',
          }}>
            Pulse<span style={{ color: 'var(--accent)' }}>HQ</span>
          </span>
          <button
            onClick={onClose}
            className="sidebar-close"
            style={{
              marginLeft: 'auto',
              color: 'var(--text-secondary)',
              display: 'none',
              padding: 4,
              borderRadius: 6,
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Section label */}
        <div style={{ padding: '20px 20px 8px' }}>
          <span style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}>
            Main Menu
          </span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '0 10px' }}>
          {NAV_ITEMS.map(item => {
            const Icon = ICON_MAP[item.icon]
            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: 3,
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--accent-dim)' : 'transparent',
                  border: `1px solid ${isActive ? 'var(--accent-glow)' : 'transparent'}`,
                  transition: 'all var(--transition)',
                })}
              >
                {({ isActive }) => (
                  <>
                    <Icon size={17} strokeWidth={isActive ? 2.5 : 1.8} />
                    {item.label}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* User footer */}
        <div style={{
          padding: '16px 20px 0',
          borderTop: '1px solid var(--border)',
          marginTop: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #00d4ff, #a78bfa)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0,
            }}>
              A
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                Alex Morgan
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                Admin
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
