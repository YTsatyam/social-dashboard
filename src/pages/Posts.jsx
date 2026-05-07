// src/pages/Posts.jsx
import { useState, useEffect } from 'react'
import { Heart, MessageCircle, Share2, Eye, Search } from 'lucide-react'
import { fetchTopPosts } from '../services/api'
import Card from '../components/common/Card'
import { PlatformBadge } from '../components/common/Badge'
import { CardSkeleton, ErrorMessage } from '../components/common/Loader'
import { formatNumber } from '../utils/formatters'

const PLATFORMS = ['All', 'Instagram', 'Twitter', 'YouTube', 'LinkedIn']

function Stat({ icon: Icon, value, color }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
      <Icon size={12} color={color} strokeWidth={1.8} />
      {formatNumber(value)}
    </span>
  )
}

export default function Posts() {
  const [posts, setPosts]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [filter, setFilter]     = useState('All')
  const [search, setSearch]     = useState('')

  useEffect(() => {
    fetchTopPosts()
      .then(setPosts)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const visible = posts.filter(p => {
    const matchPlatform = filter === 'All' || p.platform === filter.toLowerCase()
    const matchSearch   = p.content.toLowerCase().includes(search.toLowerCase())
    return matchPlatform && matchSearch
  })

  if (error) return <ErrorMessage message={error} />

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 900 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)' }}>Posts</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
          All posts across your connected platforms.
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{
            position: 'absolute', left: 12, top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
          }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search posts…"
            style={{
              width: '100%', padding: '9px 12px 9px 34px',
              background: 'var(--bg-input)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              fontSize: 13, color: 'var(--text-primary)',
              outline: 'none',
              fontFamily: 'var(--font-body)',
            }}
          />
        </div>

        {/* Platform tabs */}
        <div style={{ display: 'flex', gap: 4 }}>
          {PLATFORMS.map(p => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              style={{
                padding: '8px 14px', borderRadius: 'var(--radius-md)',
                fontSize: 13, fontWeight: filter === p ? 600 : 400,
                color: filter === p ? 'var(--accent)' : 'var(--text-secondary)',
                background: filter === p ? 'var(--accent-dim)' : 'transparent',
                border: `1px solid ${filter === p ? 'var(--accent-glow)' : 'transparent'}`,
                transition: 'all var(--transition)',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Posts list */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Array(4).fill(0).map((_, i) => <CardSkeleton key={i} height={96} />)}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visible.length === 0 && (
            <Card style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>No posts found.</p>
            </Card>
          )}
          {visible.map((post, i) => (
            <Card
              key={post.id}
              style={{
                padding: '16px 20px', display: 'flex',
                gap: 14, alignItems: 'flex-start',
                animationDelay: `${i * 50}ms`,
                transition: 'border-color var(--transition)',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-hover)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <PlatformBadge platform={post.platform} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.45,
                  marginBottom: 10,
                }}>
                  {post.content}
                </p>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <Stat icon={Heart}         value={post.likes}    color="#ff6b9d" />
                  <Stat icon={MessageCircle} value={post.comments} color="#a78bfa" />
                  <Stat icon={Share2}        value={post.shares}   color="#34d399" />
                  <Stat icon={Eye}           value={post.reach}    color="#00d4ff" />
                </div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', flexShrink: 0, paddingTop: 2 }}>
                {post.postedAt}
              </span>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
