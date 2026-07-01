import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Newspaper, Landmark, GraduationCap } from 'lucide-react'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/news', label: 'News', icon: <Newspaper size={16} /> },
    { to: '/loans', label: 'Loans', icon: <Landmark size={16} /> },
    { to: '/scholarships', label: 'Scholarships', icon: <GraduationCap size={16} /> },
  ]

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-np">Naija</span>
          <span className="brand-portal">Portal</span>
          <span className="brand-dot">●</span>
        </Link>

        <ul className="navbar-links">
          {links.map(l => (
            <li key={l.to}>
              <NavLink to={l.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                {l.icon}
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button className="navbar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="navbar-mobile">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className="mobile-link" onClick={() => setOpen(false)}>
              {l.icon} {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}
