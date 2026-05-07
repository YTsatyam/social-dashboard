// src/services/api.js
// Mock API — swap these functions for real fetch() calls later.
// Each returns a Promise to simulate async network behavior.

import {
  METRICS,
  FOLLOWER_GROWTH,
  ENGAGEMENT_DATA,
  PLATFORM_BREAKDOWN,
  RECENT_POSTS,
  ANALYTICS_MONTHLY,
  TOP_POSTS,
} from '../data/mockData'

const delay = (ms = 600) => new Promise(res => setTimeout(res, ms))

export async function fetchMetrics() {
  await delay(500)
  return METRICS
}

export async function fetchFollowerGrowth() {
  await delay(700)
  return FOLLOWER_GROWTH
}

export async function fetchEngagement() {
  await delay(600)
  return ENGAGEMENT_DATA
}

export async function fetchPlatformBreakdown() {
  await delay(550)
  return PLATFORM_BREAKDOWN
}

export async function fetchRecentPosts() {
  await delay(800)
  return RECENT_POSTS
}

export async function fetchAnalytics() {
  await delay(700)
  return ANALYTICS_MONTHLY
}

export async function fetchTopPosts() {
  await delay(650)
  return TOP_POSTS
}
