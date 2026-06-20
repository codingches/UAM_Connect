import './UserCard.css'

function UserCard({ user, onLike, onReject, isLoading }) {
  if (!user) return null

  return (
    <div className="user-card">
      <div className="card-image">
        {user.profile_picture_url ? (
          <img src={user.profile_picture_url} alt={user.full_name} />
        ) : (
          <div className="no-image">
            <span>{user.full_name.charAt(0).toUpperCase()}</span>
          </div>
        )}
      </div>
      
      <div className="card-content">
        <h2>{user.full_name}</h2>
        <p className="university">{user.university} • {user.major}</p>
        <p className="bio">{user.bio}</p>
        
        {user.interests && (
          <div className="interests">
            {user.interests.split(',').slice(0, 3).map((interest, idx) => (
              <span key={idx} className="tag">{interest.trim()}</span>
            ))}
          </div>
        )}
      </div>
      
      <div className="card-actions">
        <button 
          onClick={() => onReject(user.id)} 
          disabled={isLoading}
          className="btn-reject"
          title="Reject"
        >
          ✕
        </button>
        <button 
          onClick={() => onLike(user.id)} 
          disabled={isLoading}
          className="btn-like"
          title="Like"
        >
          ❤️
        </button>
      </div>
    </div>
  )
}

export default UserCard
