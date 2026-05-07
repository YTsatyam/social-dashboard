// src/App.jsx
import { Routes, Route } from 'react-router-dom'
import Layout    from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Posts     from './pages/Posts'
import Settings  from './pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index           element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="posts"     element={<Posts />} />
        <Route path="settings"  element={<Settings />} />
      </Route>
    </Routes>
  )
}
