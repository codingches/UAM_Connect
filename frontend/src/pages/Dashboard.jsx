import { useState, useEffect } from 'react'
import Navigation from '../components/Navigation'
import UserCard from '../components/UserCard'
import { discoverAPI } from '../services/api'
import './Dashboard.css'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    setIsLoading(true)
    try {
      const response = await discoverAPI.getUsers()
      setUsers(response.data)
      setCurrentIndex(0)
    } catch (err) {
      setMessage('Failed to load users')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLike = async (userId) => {
    setActionLoading(true)
    try {
      const response = await discoverAPI.likeUser(userId)
      if (response.data.matched) {
        setMessage('🎉 It\'s a match!')
      } else {
        setMessage('❤️ Liked!')
      }
      moveToNext()
    } catch (err) {
      setMessage('Failed to like user')
    } finally {
      setActionLoading(false)
    }
  }

  const handleReject = async (userId) => {
    setActionLoading(true)
    try {
      await discoverAPI.rejectUser(userId)
      moveToNext()
    } catch (err) {
      setMessage('Failed to reject user')
    } finally {
      setActionLoading(false)
    }
  }

  const moveToNext = () => {
    if (currentIndex < users.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setMessage('No more users to discover. Come back later!')
      setTimeout(() => loadUsers(), 2000)
    }
    setTimeout(() => setMessage(''), 3000)
  }

  const currentUser = users[currentIndex]

  return (
    <div className="dashboard">
      <Navigation />
      
      <div className="container">
        <div className="dashboard-content">
          <div className="header">
            <h1>Discover</h1>
            <p>Swipe to find your match</p>
          </div>

          {message && <div className="message">{message}</div>}

          {isLoading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : users.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">😊</div>
              <h2>No users available</h2>
              <p>Check back later for new connections</p>
              <button onClick={loadUsers} className="btn btn-primary">
                Refresh
              </button>
            </div>
          ) : (
            <UserCard 
              user={currentUser} 
              onLike={handleLike} 
              onReject={handleReject}
              isLoading={actionLoading}
            />
          )}

          {users.length > 0 && (
            <div className="progress">
              {currentIndex + 1} / {users.length}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
