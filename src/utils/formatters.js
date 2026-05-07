// src/utils/formatters.js

export function formatNumber(num) {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M'
  if (num >= 1_000)     return (num / 1_000).toFixed(1) + 'K'
  return String(num)
}

export function formatChange(val) {
  const sign = val >= 0 ? '+' : ''
  return `${sign}${val}%`
}

export function changeColor(val) {
  return val >= 0 ? 'var(--positive)' : 'var(--negative)'
}

export function changeBg(val) {
  return val >= 0 ? 'var(--positive-bg)' : 'var(--negative-bg)'
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export const PLATFORM_COLORS = {
  instagram: '#e1306c',
  twitter:   '#1da1f2',
  youtube:   '#ff0000',
  linkedin:  '#0077b5',
}
