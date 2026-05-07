// src/pages/Settings.jsx
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import Card from '../components/common/Card'
import { PLATFORM_COLORS } from '../utils/formatters'

function Toggle({ checked, onChange }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 44, height: 24, borderRadius: 12,
        background: checked ? 'var(--accent)' : 'var(--border-hover)',
        cursor: 'pointer', position: 'relative',
        transition: 'background 0.2s ease', flexShrink: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%',
        background: '#fff',
        position: 'absolute', top: 3,
        left: checked ? 23 : 3,
        transition: 'left 0.2s ease',
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }} />
    </div>
  )
}

function Section({ title, children }) {
  return (
    <Card style={{ padding: '24px' }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20 }}>
        {title}
      </h3>
      {children}
    </Card>
  )
}

function Row({ label, description, children }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div>
        <p style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 400 }}>{label}</p>
        {description && (
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}

export default function Settings() {
  const { theme, toggleTheme }  = useTheme()
  const [notifications, setNot] = useState({
    email: true, push: false, weekly: true, mentions: true,
  })
  const [connected, setConnected] = useState({
    instagram: true, twitter: true, youtube: false, linkedin: false,
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 680 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)' }}>Settings</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
          Manage your account and preferences.
        </p>
      </div>

      {/* Profile */}
      <Section title="Profile">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'linear-gradient(135deg, #00d4ff, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 700, color: '#fff',
          }}>
            A
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>Alex Morgan</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>alex@company.com</p>
          </div>
          <button style={{
            marginLeft: 'auto',
            padding: '8px 16px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--accent-dim)',
            border: '1px solid var(--accent-glow)',
            color: 'var(--accent)',
            fontSize: 13, fontWeight: 500,
          }}>
            Edit Profile
          </button>
        </div>
      </Section>

      {/* Appearance */}
      <Section title="Appearance">
        <Row label="Dark mode" description="Switch between light and dark theme">
          <Toggle checked={theme === 'dark'} onChange={toggleTheme} />
        </Row>
      </Section>

      {/* Notifications */}
      <Section title="Notifications">
        {Object.entries({
          email:    ['Email notifications',    'Get daily digests in your inbox'],
          push:     ['Push notifications',     'Browser notifications for new activity'],
          weekly:   ['Weekly report',          'Summary of your week every Monday'],
          mentions: ['Mentions & replies',     'Notify when someone mentions you'],
        }).map(([key, [label, desc]], i, arr) => (
          <div key={key} style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <Row label={label} description={desc}>
              <Toggle
                checked={notifications[key]}
                onChange={val => setNot(n => ({ ...n, [key]: val }))}
              />
            </Row>
          </div>
        ))}
      </Section>

      {/* Connected platforms */}
      <Section title="Connected Platforms">
        {Object.entries(connected).map(([platform, isConnected], i, arr) => (
          <div key={platform} style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <Row
              label={platform.charAt(0).toUpperCase() + platform.slice(1)}
              description={isConnected ? 'Connected and syncing' : 'Not connected'}
            >
              <button
                onClick={() => setConnected(c => ({ ...c, [platform]: !c[platform] }))}
                style={{
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 12, fontWeight: 600,
                  background: isConnected ? 'var(--negative-bg)' : 'var(--positive-bg)',
                  color: isConnected ? 'var(--negative)' : 'var(--positive)',
                  border: `1px solid ${isConnected ? 'var(--negative)' : 'var(--positive)'}`,
                  transition: 'all var(--transition)',
                }}
              >
                {isConnected ? 'Disconnect' : 'Connect'}
              </button>
            </Row>
          </div>
        ))}
      </Section>

      {/* Danger zone */}
      <Section title="Danger Zone">
        <Row label="Delete account" description="Permanently delete your account and all data">
          <button style={{
            padding: '7px 14px', borderRadius: 'var(--radius-sm)',
            background: 'var(--negative-bg)',
            border: '1px solid var(--negative)',
            color: 'var(--negative)',
            fontSize: 12, fontWeight: 600,
          }}>
            Delete Account
          </button>
        </Row>
      </Section>
    </div>
  )
}
