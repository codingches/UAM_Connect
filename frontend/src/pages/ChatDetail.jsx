import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { matchesAPI } from '../services/api'
import './ChatDetail.css'

function ChatDetail() {
  const { matchId } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [messageText, setMessageText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    loadMessages()
    const interval = setInterval(loadMessages, 3000) // Poll for new messages
    return () => clearInterval(interval)
  }, [matchId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadMessages = async () => {
    try {
      const response = await matchesAPI.getMessages(matchId)
      setMessages(response.data)
    } catch (err) {
      setMessage('Failed to load messages')
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!messageText.trim()) return

    setIsSending(true)
    try {
      await matchesAPI.sendMessage(matchId, messageText)
      setMessageText('')
      loadMessages()
    } catch (err) {
      setMessage('Failed to send message')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="chat-page">
      <Navigation />
      
      <div className="container">
        <div className="chat-container">
          <div className="chat-header">
            <button onClick={() => navigate('/matches')} className="btn-back">←</button>
            <h1>Message</h1>
            <div></div>
          </div>

          {message && <div className="error">{message}</div>}

          <div className="messages-list">
            {messages.length === 0 ? (
              <div className="empty-chat">
                <p>No messages yet. Start the conversation!</p>
              </div>
            ) : (
              messages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`message-item ${msg.is_read ? 'read' : 'unread'}`}
                >
                  <div className="message-bubble">
                    <p>{msg.content}</p>
                    <span className="timestamp">
                      {new Date(msg.created_at).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="message-input-form">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type a message..."
              disabled={isSending}
            />
            <button 
              type="submit" 
              disabled={isSending || !messageText.trim()}
              className="btn-send"
            >
              {isSending ? '...' : '→'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ChatDetail
