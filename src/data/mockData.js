// src/data/mockData.js

export const METRICS = [
  { id: 'followers',  label: 'Total Followers', value: 284500,   change: +12.4, icon: 'Users',     color: '#00d4ff', suffix: '' },
  { id: 'likes',      label: 'Total Likes',     value: 1920300,  change: +8.1,  icon: 'Heart',     color: '#ff6b9d', suffix: '' },
  { id: 'engagement', label: 'Avg Engagement',  value: 6.8,      change: +2.3,  icon: 'TrendingUp',color: '#a78bfa', suffix: '%' },
  { id: 'reach',      label: 'Weekly Reach',    value: 540200,   change: -1.7,  icon: 'Globe',     color: '#34d399', suffix: '' },
]

export const FOLLOWER_GROWTH = [
  { month: 'Oct', instagram: 42000, twitter: 18000, youtube: 9000 },
  { month: 'Nov', instagram: 47000, twitter: 19500, youtube: 10200 },
  { month: 'Dec', instagram: 51000, twitter: 20100, youtube: 11800 },
  { month: 'Jan', instagram: 58000, twitter: 22000, youtube: 13500 },
  { month: 'Feb', instagram: 63000, twitter: 23800, youtube: 15200 },
  { month: 'Mar', instagram: 71000, twitter: 25400, youtube: 17900 },
]

export const ENGAGEMENT_DATA = [
  { day: 'Mon', rate: 5.2 },
  { day: 'Tue', rate: 6.8 },
  { day: 'Wed', rate: 7.1 },
  { day: 'Thu', rate: 5.9 },
  { day: 'Fri', rate: 8.4 },
  { day: 'Sat', rate: 9.2 },
  { day: 'Sun', rate: 6.5 },
]

export const PLATFORM_BREAKDOWN = [
  { name: 'Instagram', value: 45, color: '#e1306c' },
  { name: 'Twitter',   value: 28, color: '#1da1f2' },
  { name: 'YouTube',   value: 18, color: '#ff0000' },
  { name: 'LinkedIn',  value: 9,  color: '#0077b5' },
]

export const RECENT_POSTS = [
  {
    id: 1, platform: 'instagram',
    content: 'Behind the scenes of our latest product shoot 📸',
    likes: 12400, comments: 843, shares: 320, reach: 84000,
    postedAt: '2h ago', status: 'published',
  },
  {
    id: 2, platform: 'twitter',
    content: 'Just dropped our Q1 report — growth is up across all channels.',
    likes: 3800, comments: 412, shares: 1100, reach: 29000,
    postedAt: '5h ago', status: 'published',
  },
  {
    id: 3, platform: 'youtube',
    content: 'How we grew 0 → 100K subscribers (full breakdown)',
    likes: 8900, comments: 1240, shares: 560, reach: 112000,
    postedAt: '1d ago', status: 'published',
  },
  {
    id: 4, platform: 'linkedin',
    content: 'Excited to announce our new partnership with TechCorp.',
    likes: 2100, comments: 198, shares: 430, reach: 18000,
    postedAt: '2d ago', status: 'published',
  },
]

export const ANALYTICS_MONTHLY = [
  { month: 'Oct', impressions: 210000, clicks: 18400, conversions: 1200 },
  { month: 'Nov', impressions: 240000, clicks: 21000, conversions: 1450 },
  { month: 'Dec', impressions: 195000, clicks: 17200, conversions: 1100 },
  { month: 'Jan', impressions: 280000, clicks: 26800, conversions: 1900 },
  { month: 'Feb', impressions: 310000, clicks: 29400, conversions: 2200 },
  { month: 'Mar', impressions: 360000, clicks: 34100, conversions: 2650 },
]

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',  icon: 'LayoutDashboard', path: '/' },
  { id: 'analytics', label: 'Analytics',  icon: 'BarChart2',       path: '/analytics' },
  { id: 'posts',     label: 'Posts',      icon: 'FileText',        path: '/posts' },
  { id: 'settings',  label: 'Settings',   icon: 'Settings',        path: '/settings' },
]

export const TOP_POSTS = [
  { id: 1, platform: 'instagram', content: 'Behind the scenes shoot 📸', likes: 12400, comments: 843, reach: 84000, postedAt: '2h ago' },
  { id: 2, platform: 'youtube',   content: '0 → 100K subscribers breakdown', likes: 8900, comments: 1240, reach: 112000, postedAt: '1d ago' },
  { id: 3, platform: 'twitter',   content: 'Q1 report — growth across channels', likes: 3800, comments: 412, reach: 29000, postedAt: '5h ago' },
  { id: 4, platform: 'linkedin',  content: 'New partnership with TechCorp', likes: 2100, comments: 198, reach: 18000, postedAt: '2d ago' },
  { id: 5, platform: 'instagram', content: 'Summer campaign reveal 🌅', likes: 9600, comments: 720, reach: 67000, postedAt: '3d ago' },
  { id: 6, platform: 'twitter',   content: 'Thread: lessons from 1M impressions', likes: 5400, comments: 634, reach: 44000, postedAt: '4d ago' },
]
