// src/pages/Analytics.jsx
import { useState, useEffect } from 'react'
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { fetchAnalytics, fetchFollowerGrowth } from '../services/api'
import Card from '../components/common/Card'
import { CardSkeleton, ErrorMessage } from '../components/common/Loader'
import { formatNumber } from '../utils/formatters'

const TABS = ['Overview', 'Followers', 'Engagement']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: '12px 16px', boxShadow: 'var(--shadow)',
    }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, fontSize: 13, marginBottom: 4 }}>
          <span style={{ color: p.color, textTransform: 'capitalize' }}>{p.dataKey}</span>
          <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
            {formatNumber(p.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Analytics() {
  const [tab, setTab]         = useState('Overview')
  const [monthly, setMonthly] = useState([])
  const [growth, setGrowth]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    Promise.all([fetchAnalytics(), fetchFollowerGrowth()])
      .then(([m, g]) => { setMonthly(m); setGrowth(g) })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (error) return <ErrorMessage message={error} />

  const summaryCards = [
    { label: 'Total Impressions', value: loading ? null : monthly.reduce((s,d) => s + d.impressions, 0), color: '#00d4ff' },
    { label: 'Total Clicks',      value: loading ? null : monthly.reduce((s,d) => s + d.clicks,      0), color: '#a78bfa' },
    { label: 'Total Conversions', value: loading ? null : monthly.reduce((s,d) => s + d.conversions, 0), color: '#34d399' },
    { label: 'Avg CTR',           value: loading ? null : '8.4%',                                        color: '#fb923c' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1400 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)' }}>Analytics</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
          6-month performance overview across all platforms.
        </p>
      </div>

      {/* Summary cards */}
      <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {summaryCards.map((c, i) => (
          <div key={i} className="fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <Card style={{ padding: '20px 24px' }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{c.label}</p>
              {loading
                ? <div className="skeleton" style={{ height: 28, width: '60%' }} />
                : <p style={{
                    fontSize: 24, fontWeight: 600, fontFamily: 'var(--font-mono)',
                    color: c.color, letterSpacing: '-0.5px',
                  }}>
                    {typeof c.value === 'number' ? formatNumber(c.value) : c.value}
                  </p>}
            </Card>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '8px 16px',
              fontSize: 13, fontWeight: tab === t ? 600 : 400,
              color: tab === t ? 'var(--accent)' : 'var(--text-secondary)',
              borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}`,
              borderRadius: 0,
              background: 'none',
              transition: 'all var(--transition)',
              marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Chart */}
      {loading ? <CardSkeleton height={320} /> : (
        <Card style={{ padding: '24px' }} className="fade-in">
          {tab === 'Overview' && (
            <>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20 }}>
                Impressions, Clicks & Conversions
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={monthly} margin={{ top: 4, right: 8, bottom: 0, left: -8 }}>
                  <defs>
                    <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#a78bfa" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} formatter={v => <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{v}</span>} />
                  <Area type="monotone" dataKey="impressions" stroke="#00d4ff" strokeWidth={2} fill="url(#gi)" />
                  <Area type="monotone" dataKey="clicks"      stroke="#a78bfa" strokeWidth={2} fill="url(#gc)" />
                </AreaChart>
              </ResponsiveContainer>
            </>
          )}

          {tab === 'Followers' && (
            <>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20 }}>
                Follower growth by platform
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={growth} margin={{ top: 4, right: 8, bottom: 0, left: -8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} formatter={v => <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{v}</span>} />
                  <Bar dataKey="instagram" fill="#e1306c" radius={[3,3,0,0]} />
                  <Bar dataKey="twitter"   fill="#1da1f2" radius={[3,3,0,0]} />
                  <Bar dataKey="youtube"   fill="#ff4444" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </>
          )}

          {tab === 'Engagement' && (
            <>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20 }}>
                Conversions over time
              </h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={monthly} margin={{ top: 4, right: 8, bottom: 0, left: -8 }}>
                  <defs>
                    <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#34d399" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="conversions" stroke="#34d399" strokeWidth={2.5} fill="url(#gg)" />
                </AreaChart>
              </ResponsiveContainer>
            </>
          )}
        </Card>
      )}
    </div>
  )
}
