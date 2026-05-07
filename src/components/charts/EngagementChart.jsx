// src/components/charts/EngagementChart.jsx
import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Cell,
} from 'recharts'
import Card from '../common/Card'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow)',
    }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{label}</p>
      <p style={{
        fontSize: 15, fontWeight: 600,
        fontFamily: 'var(--font-mono)',
        color: 'var(--accent)',
      }}>
        {payload[0].value}%
      </p>
    </div>
  )
}

export default function EngagementChart({ data = [] }) {
  const max = Math.max(...data.map(d => d.rate))

  return (
    <Card style={{ padding: '24px' }}>
      <h2 style={{
        fontSize: 15, fontWeight: 600,
        color: 'var(--text-primary)', marginBottom: 20,
      }}>
        Daily Engagement Rate
      </h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false} tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false} tickLine={false}
            tickFormatter={v => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-hover)', radius: 4 }} />
          <Bar dataKey="rate" radius={[4, 4, 0, 0]} maxBarSize={48}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.rate === max ? 'var(--accent)' : 'var(--border-hover)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
