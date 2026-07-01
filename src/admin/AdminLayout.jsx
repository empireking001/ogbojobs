import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Newspaper, Landmark, GraduationCap,
  Search, MonitorPlay, Settings, LogOut, ExternalLink
} from 'lucide-react'
import './Admin.css'

const BASE = "/np-admin-x7k/dashboard";

const navItems = [
  { label: 'Content', items: [
    { to: `${BASE}`, label: 'Dashboard', icon: <LayoutDashboard size={16} />, end: true },
    { to: `${BASE}/news`, label: 'News Articles', icon: <Newspaper size={16} /> },
    { to: `${BASE}/loans`, label: 'Loans', icon: <Landmark size={16} /> },
    { to: `${BASE}/scholarships`, label: 'Scholarships', icon: <GraduationCap size={16} /> },
  ]},
  { label: 'Growth', items: [
    { to: `${BASE}/seo`, label: 'SEO Tools', icon: <Search size={16} /> },
    { to: `${BASE}/ads`, label: 'Ad Slots', icon: <MonitorPlay size={16} /> },
  ]},
  { label: 'System', items: [
    { to: `${BASE}/settings`, label: 'Settings', icon: <Settings size={16} /> },
  ]}
]

export default function AdminLayout() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('np_admin_token')
    navigate('/np-admin-x7k')
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <a href="/">Naija<span style={{ color: 'var(--beige-dark)' }}>Portal</span></a>
          <span className="admin-tag" style={{ marginLeft: 8 }}>Admin</span>
        </div>

        <nav className="admin-nav">
          {navItems.map(group => (
            <div key={group.label}>
              <div className="admin-nav-label">{group.label}</div>
              {group.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-nav-link">
            <ExternalLink size={16} /> View Site
          </a>
          <button onClick={logout} className="admin-nav-link" style={{ width: '100%', color: '#ff6b6b' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
