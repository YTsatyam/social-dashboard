// src/components/charts/FollowerGrowthChart.jsx
import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import Card from '../common/Card'

const LINES = [
  { key: 'instagram', color: '#e1306c' },
  { key: 'twitter',   color: '#1da1f2' },
  { key: 'youtube',   color: '#ff4444' },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow)',
    }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} style={{
          display: 'flex', justifyContent: 'space-between', gap: 24,
          fontSize: 13, marginBottom: 4,
        }}>
          <span style={{ color: p.color, textTransform: 'capitalize' }}>{p.dataKey}</span>
          <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
            {(p.value / 1000).toFixed(1)}K
          </span>
        </div>
      ))}
    </div>
  )
}

export default function FollowerGrowthChart({ data = [] }) {
  return (
    <Card style={{ padding: '24px' }}>
      <h2 style={{
        fontSize: 15, fontWeight: 600,
        color: 'var(--text-primary)', marginBottom: 20,
      }}>
        Follower Growth
      </h2>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false} tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false} tickLine={false}
            tickFormatter={v => `${(v/1000).toFixed(0)}K`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            formatter={val => (
              <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{val}</span>
            )}
          />
          {LINES.map(l => (
            <Line
              key={l.key}
              type="monotone"
              dataKey={l.key}
              stroke={l.color}
              strokeWidth={2}
              dot={{ r: 3, fill: l.color, strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
