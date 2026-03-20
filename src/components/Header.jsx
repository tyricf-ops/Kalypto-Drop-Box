import { Link, useLocation } from 'react-router-dom'
import './Header.css'

export default function Header({ userProfile }) {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="header">
      <Link to="/" className="logo">
        P<span>olaris</span>
      </Link>

      <nav className="header-nav">
        <Link to="/" className={isActive('/') ? 'active' : ''}>
          Home
        </Link>
        {userProfile && (
          <>
            <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
              My Profile
            </Link>
            <Link to="/accountability" className={isActive('/accountability') ? 'active' : ''}>
              Accountability
            </Link>
          </>
        )}
      </nav>

      <div className="header-actions">
        {userProfile ? (
          <div className="profile-badge">
            <div className="profile-dot" />
            <span className="mono">Profile Active</span>
          </div>
        ) : (
          <Link to="/survey" className="btn btn-primary btn-sm">
            Get Started
          </Link>
        )}
      </div>
    </header>
  )
}
