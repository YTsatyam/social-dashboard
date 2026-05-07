// src/components/dashboard/RecentPosts.jsx
import { Heart, MessageCircle, Share2, Eye } from 'lucide-react'
import { formatNumber } from '../../utils/formatters'
import { PlatformBadge } from '../common/Badge'
import Card from '../common/Card'

function Stat({ icon: Icon, value, color }) {
  return (
    <span style={{
      display: 'flex', alignItems: 'center', gap: 4,
      fontSize: 12, color: 'var(--text-secondary)',
    }}>
      <Icon size={13} color={color} strokeWidth={1.8} />
      {formatNumber(value)}
    </span>
  )
}

export default function RecentPosts({ posts = [] }) {
  return (
    <Card style={{ padding: '24px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 20,
      }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
          Recent Posts
        </h2>
        <span style={{
          fontSize: 12, color: 'var(--accent)', fontWeight: 500,
          cursor: 'pointer',
        }}>
          View all →
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {posts.map((post, i) => (
          <div
            key={post.id}
            style={{
              display: 'flex', gap: 14, alignItems: 'flex-start',
              padding: '14px 12px',
              borderRadius: 'var(--radius-md)',
              transition: 'background var(--transition)',
              animationDelay: `${i * 80}ms`,
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <PlatformBadge platform={post.platform} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontSize: 13, color: 'var(--text-primary)', fontWeight: 400,
                lineHeight: 1.4, marginBottom: 8,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {post.content}
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Stat icon={Heart}         value={post.likes}    color="#ff6b9d" />
                <Stat icon={MessageCircle} value={post.comments} color="#a78bfa" />
                <Stat icon={Share2}        value={post.shares}   color="#34d399" />
                <Stat icon={Eye}           value={post.reach}    color="#00d4ff" />
              </div>
            </div>

            <span style={{
              fontSize: 11, color: 'var(--text-muted)',
              whiteSpace: 'nowrap', flexShrink: 0,
              paddingTop: 2,
            }}>
              {post.postedAt}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}
