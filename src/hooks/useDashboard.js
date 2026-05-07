// src/hooks/useDashboard.js
import { useState, useEffect } from 'react'
import {
  fetchMetrics,
  fetchFollowerGrowth,
  fetchEngagement,
  fetchPlatformBreakdown,
  fetchRecentPosts,
} from '../services/api'

export function useDashboard() {
  const [data, setData] = useState({
    metrics: [],
    followerGrowth: [],
    engagement: [],
    platformBreakdown: [],
    recentPosts: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        setError(null)
        const [metrics, followerGrowth, engagement, platformBreakdown, recentPosts] =
          await Promise.all([
            fetchMetrics(),
            fetchFollowerGrowth(),
            fetchEngagement(),
            fetchPlatformBreakdown(),
            fetchRecentPosts(),
          ])
        if (!cancelled) {
          setData({ metrics, followerGrowth, engagement, platformBreakdown, recentPosts })
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load data')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [])

  return { ...data, loading, error }
}
