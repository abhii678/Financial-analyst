import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Portfolio from './pages/Portfolio'
import Markets from './pages/Markets'
import AIAnalyst from './pages/AIAnalyst'
import Reports from './pages/Reports'

const navItems = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/markets', icon: '📈', label: 'Markets' },
  { to: '/portfolio', icon: '💼', label: 'Portfolio' },
  { to: '/ai-analyst', icon: '🤖', label: 'AI Analyst', badge: 'AI' },
  { to: '/reports', icon: '📋', label: 'Reports' },
]

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">
              <div className="logo-icon">F</div>
              <div>
                <div className="logo-text">Finassist</div>
              </div>
              <span className="logo-badge">AI</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            <span className="nav-section-label">Main</span>
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </NavLink>
            ))}

            <span className="nav-section-label">Settings</span>
            <div className="nav-item">
              <span className="nav-icon">⚙️</span>
              <span>Settings</span>
            </div>
          </nav>

          <div className="sidebar-footer">
            <div className="user-card">
              <div className="user-avatar">U</div>
              <div className="user-info">
                <div className="user-name">User</div>
                <div className="user-plan">Pro Plan</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/markets" element={<Markets />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/ai-analyst" element={<AIAnalyst />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
