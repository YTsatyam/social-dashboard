// src/components/dashboard/MetricCard.jsx
import { Users, Heart, TrendingUp, Globe, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { formatNumber, formatChange, changeColor, changeBg } from '../../utils/formatters'

const ICON_MAP = { Users, Heart, TrendingUp, Globe }

export default function MetricCard({ metric, style = {} }) {
  const Icon   = ICON_MAP[metric.icon] || TrendingUp
  const isPos  = metric.change >= 0
  const Arrow  = isPos ? ArrowUpRight : ArrowDownRight

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '22px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      transition: 'border-color var(--transition), box-shadow var(--transition)',
      cursor: 'default',
      ...style,
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--border-hover)'
        e.currentTarget.style.boxShadow   = 'var(--shadow)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 'var(--radius-sm)',
          background: metric.color + '18',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={metric.color} strokeWidth={2} />
        </div>

        <span style={{
          display: 'flex', alignItems: 'center', gap: 3,
          fontSize: 12, fontWeight: 600,
          color: changeColor(metric.change),
          background: changeBg(metric.change),
          padding: '4px 8px', borderRadius: 20,
        }}>
          <Arrow size={12} strokeWidth={2.5} />
          {formatChange(metric.change)}
        </span>
      </div>

      {/* Value */}
      <div>
        <div style={{
          fontSize: 28, fontWeight: 600,
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-primary)',
          letterSpacing: '-1px',
          lineHeight: 1,
        }}>
          {formatNumber(metric.value)}{metric.suffix}
        </div>
        <div style={{
          fontSize: 13, color: 'var(--text-secondary)',
          marginTop: 6, fontWeight: 400,
        }}>
          {metric.label}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        height: 3, borderRadius: 2,
        background: 'var(--border)',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${Math.min(Math.abs(metric.change) * 6, 100)}%`,
          background: metric.color,
          borderRadius: 2,
          transition: 'width 1s ease',
        }} />
      </div>
    </div>
  )
}
