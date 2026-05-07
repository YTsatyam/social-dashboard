// src/pages/Dashboard.jsx
import { useDashboard } from '../hooks/useDashboard'
import MetricCard from '../components/dashboard/MetricCard'
import RecentPosts from '../components/dashboard/RecentPosts'
import PlatformSummary from '../components/dashboard/PlatformSummary'
import FollowerGrowthChart from '../components/charts/FollowerGrowthChart'
import EngagementChart from '../components/charts/EngagementChart'
import PlatformChart from '../components/charts/PlatformChart'
import { MetricSkeleton, CardSkeleton, ErrorMessage } from '../components/common/Loader'

export default function Dashboard() {
  const { metrics, followerGrowth, engagement, platformBreakdown, recentPosts, loading, error } =
    useDashboard()

  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1400 }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
            Good morning, Alex 👋
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
            Here's what's happening with your social channels today.
          </p>
        </div>
        <span style={{
          fontSize: 12, color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          Last updated: just now
        </span>
      </div>

      {/* Metric cards */}
      <div
        className="metrics-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}
      >
        {loading
          ? Array(4).fill(0).map((_, i) => <MetricSkeleton key={i} />)
          : metrics.map((m, i) => (
              <div key={m.id} style={{ animationDelay: `${i * 60}ms` }} className="fade-up">
                <MetricCard metric={m} />
              </div>
            ))}
      </div>

      {/* Charts row */}
      <div
        className="charts-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
      >
        {loading
          ? <>
              <CardSkeleton height={300} />
              <CardSkeleton height={300} />
            </>
          : <>
              <FollowerGrowthChart data={followerGrowth} />
              <EngagementChart     data={engagement}     />
            </>}
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>
        {loading
          ? <>
              <CardSkeleton height={320} />
              <CardSkeleton height={320} />
            </>
          : <>
              <RecentPosts posts={recentPosts} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <PlatformChart   data={platformBreakdown} />
                <PlatformSummary data={platformBreakdown} />
              </div>
            </>}
      </div>
    </div>
  )
}
