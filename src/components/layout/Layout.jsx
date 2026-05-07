// src/components/layout/Layout.jsx
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        minWidth: 0, overflow: 'hidden',
      }}>
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main
          className="main-content"
          style={{ flex: 1, padding: 28, overflowY: 'auto' }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
