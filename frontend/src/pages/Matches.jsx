import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { matchesAPI } from '../services/api'
import './Matches.css'

function Matches() {
  const [matches, setMatches] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadMatches()
  }, [])

  const loadMatches = async () => {
    setIsLoading(true)
    try {
      const response = await matchesAPI.getMatches()
      setMatches(response.data)
    } catch (err) {
      setMessage('Failed to load matches')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUnmatch = async (matchId) => {
    if (confirm('Are you sure you want to unmatch?')) {
      try {
        await matchesAPI.deleteMatch(matchId)
        setMatches(prev => prev.filter(m => m.id !== matchId))
        setMessage('Unmatched successfully')
        setTimeout(() => setMessage(''), 3000)
      } catch (err) {
        setMessage('Failed to unmatch')
      }
    }
  }

  return (
    <div className="matches-page">
      <Navigation />
      
      <div className="container">
        <div className="matches-content">
          <div className="header">
            <h1>Matches</h1>
            <p>Your connections</p>
          </div>

          {message && <div className="message success">{message}</div>}

          {isLoading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : matches.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💔</div>
              <h2>No matches yet</h2>
              <p>Go back to Discover and start swiping!</p>
              <Link to="/dashboard" className="btn btn-primary">
                Start Discovering
              </Link>
            </div>
          ) : (
            <div className="matches-grid">
              {matches.map(match => (
                <div key={match.id} className="match-card">
                  <div className="match-image">
                    {match.user.profile_picture_url ? (
                      <img src={match.user.profile_picture_url} alt={match.user.full_name} />
                    ) : (
                      <div className="no-image">
                        <span>{match.user.full_name.charAt(0).toUpperCase()}</span>
                      </div>
                    )}
                  </div>

                  <div className="match-info">
                    <h3>{match.user.full_name}</h3>
                    <p className="university">{match.user.major}</p>
                    {match.last_message_at && (
                      <p className="last-message">Last message: {new Date(match.last_message_at).toLocaleDateString()}</p>
                    )}
                  </div>

                  <div className="match-actions">
                    <Link 
                      to={`/matches/${match.id}/chat`} 
                      className="btn btn-primary"
                    >
                      Message
                    </Link>
                    <button 
                      onClick={() => handleUnmatch(match.id)}
                      className="btn btn-danger"
                    >
                      Unmatch
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Matches
