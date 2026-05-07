// src/components/common/Badge.jsx
import { PLATFORM_COLORS } from '../../utils/formatters'

export function PlatformBadge({ platform }) {
  const color = PLATFORM_COLORS[platform] || '#888'
  const labels = { instagram: 'IG', twitter: 'TW', youtube: 'YT', linkedin: 'LI' }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: 28, height: 28,
      borderRadius: 'var(--radius-sm)',
      background: color + '22',
      color: color,
      fontSize: 11, fontWeight: 700,
      letterSpacing: '0.5px',
      flexShrink: 0,
    }}>
      {labels[platform] || platform.slice(0,2).toUpperCase()}
    </span>
  )
}

export function StatusBadge({ status }) {
  const map = {
    published: { bg: 'var(--positive-bg)', color: 'var(--positive)', label: 'Published' },
    draft:     { bg: 'var(--bg-hover)',     color: 'var(--text-muted)', label: 'Draft' },
    scheduled: { bg: 'rgba(251,146,60,0.12)', color: '#fb923c', label: 'Scheduled' },
  }
  const s = map[status] || map.draft
  return (
    <span style={{
      fontSize: 11, fontWeight: 600,
      padding: '3px 8px', borderRadius: 20,
      background: s.bg, color: s.color,
    }}>
      {s.label}
    </span>
  )
}
