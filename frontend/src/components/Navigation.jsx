import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Navigation.css'

function Navigation({ username, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>📊 DevTrach Dashboard</h1>
        </div>
        <div className="nav-menu">
          <span className="user-info">Welcome, <strong>{username}</strong></span>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
