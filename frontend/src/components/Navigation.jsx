import { Link, useNavigate } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/dashboard" className="nav-brand">💝 UAM Connect</Link>
        
        <div className="nav-menu">
          <Link to="/dashboard" className="nav-link">Discover</Link>
          <Link to="/matches" className="nav-link">Matches</Link>
          <Link to="/profile" className="nav-link">Profile</Link>
          <button onClick={handleLogout} className="nav-link logout">Logout</button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
