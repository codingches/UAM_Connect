import { useState, useEffect } from 'react'
import Navigation from '../components/Navigation'
import { profileAPI } from '../services/api'
import './Profile.css'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({})

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const response = await profileAPI.getMyProfile()
      setProfile(response.data)
      setFormData(response.data)
    } catch (err) {
      setMessage('Failed to load profile')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const response = await profileAPI.updateProfile(formData)
      setProfile(response.data)
      setIsEditing(false)
      setMessage('Profile updated successfully')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to update profile')
    } finally {
      setIsLoading(false)
    }
  }

  if (!profile) {
    return (
      <div className="profile-page">
        <Navigation />
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <Navigation />
      
      <div className="container">
        <div className="profile-content">
          <div className="profile-header">
            <h1>My Profile</h1>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className={`btn ${isEditing ? 'btn-secondary' : 'btn-primary'}`}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {message && <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message}
          </div>}

          {isEditing ? (
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-section">
                <h2>Basic Information</h2>
                
                <div className="form-group">
                  <label htmlFor="full_name">Full Name</label>
                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    value={formData.full_name || ''}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="university">University</label>
                  <input
                    id="university"
                    name="university"
                    type="text"
                    value={formData.university || ''}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="major">Major</label>
                  <input
                    id="major"
                    name="major"
                    type="text"
                    value={formData.major || ''}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-section">
                <h2>About You</h2>
                
                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio || ''}
                    onChange={handleChange}
                    placeholder="Tell us about yourself..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="interests">Interests (comma-separated)</label>
                  <input
                    id="interests"
                    name="interests"
                    type="text"
                    value={formData.interests || ''}
                    onChange={handleChange}
                    placeholder="e.g., Music, Sports, Travel"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="profile_picture_url">Profile Picture URL</label>
                  <input
                    id="profile_picture_url"
                    name="profile_picture_url"
                    type="url"
                    value={formData.profile_picture_url || ''}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          ) : (
            <div className="profile-view">
              <div className="profile-card">
                {profile.profile_picture_url ? (
                  <img src={profile.profile_picture_url} alt={profile.full_name} className="profile-pic" />
                ) : (
                  <div className="profile-pic-placeholder">
                    {profile.full_name.charAt(0).toUpperCase()}
                  </div>
                )}

                <h2>{profile.full_name}</h2>
                <p className="username">@{profile.username}</p>
                <p className="university">{profile.university} • {profile.major}</p>

                {profile.bio && (
                  <div className="bio-section">
                    <h3>About</h3>
                    <p>{profile.bio}</p>
                  </div>
                )}

                {profile.interests && (
                  <div className="interests-section">
                    <h3>Interests</h3>
                    <div className="interests">
                      {profile.interests.split(',').map((interest, idx) => (
                        <span key={idx} className="tag">{interest.trim()}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="profile-meta">
                  <p>Joined {new Date(profile.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
