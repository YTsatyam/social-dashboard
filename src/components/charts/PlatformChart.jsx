// src/components/charts/PlatformChart.jsx
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip,
} from 'recharts'
import Card from '../common/Card'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow)',
    }}>
      <p style={{ fontSize: 13, color: d.payload.color, fontWeight: 600 }}>{d.name}</p>
      <p style={{
        fontSize: 15, fontFamily: 'var(--font-mono)', fontWeight: 600,
        color: 'var(--text-primary)',
      }}>
        {d.value}%
      </p>
    </div>
  )
}

export default function PlatformChart({ data = [] }) {
  return (
    <Card style={{ padding: '24px' }}>
      <h2 style={{
        fontSize: 15, fontWeight: 600,
        color: 'var(--text-primary)', marginBottom: 4,
      }}>
        Platform Distribution
      </h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={46} outerRadius={68}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data.map(d => (
            <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 8, height: 8, borderRadius: 2,
                background: d.color, flexShrink: 0,
              }} />
              <span style={{ flex: 1, fontSize: 12, color: 'var(--text-secondary)' }}>
                {d.name}
              </span>
              <span style={{
                fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)',
              }}>
                {d.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
