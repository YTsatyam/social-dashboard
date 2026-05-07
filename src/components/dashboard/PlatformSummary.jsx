// src/components/dashboard/PlatformSummary.jsx
import Card from '../common/Card'

export default function PlatformSummary({ data = [] }) {
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <Card style={{ padding: '24px' }}>
      <h2 style={{
        fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20,
      }}>
        Platform Split
      </h2>

      {/* Stacked bar */}
      <div style={{
        height: 8, borderRadius: 4, overflow: 'hidden',
        display: 'flex', marginBottom: 20, gap: 2,
      }}>
        {data.map(d => (
          <div key={d.name} style={{
            flex: d.value,
            background: d.color,
            transition: 'flex 0.6s ease',
          }} />
        ))}
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.map(d => (
          <div key={d.name} style={{
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              width: 10, height: 10, borderRadius: 2,
              background: d.color, flexShrink: 0,
            }} />
            <span style={{ flex: 1, fontSize: 13, color: 'var(--text-secondary)' }}>
              {d.name}
            </span>
            <span style={{
              fontSize: 13, fontWeight: 600,
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-primary)',
            }}>
              {d.value}%
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}
