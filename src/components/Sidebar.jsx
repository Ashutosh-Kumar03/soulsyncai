import { useState } from 'react'

export default function Sidebar({ chats, currentChatId, onNewChat, onSelectChat, onSignOut, user, isOpen }) {
  const [hover, setHover] = useState(null)

  if (!isOpen) return null

  return (
    <div style={{
      width: '260px', background: '#111118',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', flexShrink: 0
    }}>
      {/* Logo */}
      <div style={{
        padding: '20px 16px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          gap: '10px', marginBottom: '16px'
        }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #7c6fff, #5b4fd8)',
            borderRadius: '10px', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '16px', boxShadow: '0 0 20px rgba(124,111,255,0.3)'
          }}>🌙</div>
          <span style={{ fontSize: '15px', fontWeight: '600', color: '#fff' }}>
            Soul<span style={{ color: '#7c6fff' }}>Sync</span> AI
          </span>
        </div>

        <button
          onClick={onNewChat}
          style={{
            width: '100%', padding: '10px 14px',
            background: 'rgba(124,111,255,0.1)',
            border: '1px solid rgba(124,111,255,0.25)',
            borderRadius: '10px', color: '#7c6fff',
            fontSize: '13px', fontWeight: '500',
            cursor: 'pointer', display: 'flex',
            alignItems: 'center', gap: '8px',
            fontFamily: 'inherit', transition: 'all 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(124,111,255,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(124,111,255,0.1)'}
        >
          ✏️ New conversation
        </button>
      </div>

      {/* Chat history */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
        <p style={{
          fontSize: '11px', fontWeight: '600', color: '#444455',
          textTransform: 'uppercase', letterSpacing: '1px',
          padding: '4px 8px 8px'
        }}>Today</p>

        {chats.map(chat => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            onMouseEnter={() => setHover(chat.id)}
            onMouseLeave={() => setHover(null)}
            style={{
              padding: '9px 12px', borderRadius: '8px',
              cursor: 'pointer', fontSize: '13px',
              color: chat.id === currentChatId ? '#ececec' : '#666680',
              background: chat.id === currentChatId
                ? 'rgba(255,255,255,0.07)'
                : hover === chat.id ? 'rgba(255,255,255,0.04)' : 'transparent',
              whiteSpace: 'nowrap', overflow: 'hidden',
              textOverflow: 'ellipsis', marginBottom: '2px',
              transition: 'all 0.15s'
            }}
          >
            {chat.title}
          </div>
        ))}
      </div>

      {/* User */}
      <div style={{
        padding: '12px 8px',
        borderTop: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div
          onClick={onSignOut}
          style={{
            padding: '10px 12px', borderRadius: '10px',
            display: 'flex', alignItems: 'center', gap: '10px',
            cursor: 'pointer', transition: 'background 0.15s'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #ff6b9d, #c44dff)',
            borderRadius: '8px', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '13px', fontWeight: '600', color: 'white', flexShrink: 0
          }}>
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '13px', fontWeight: '500', color: '#ececec', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.email}
            </div>
            <div style={{ fontSize: '11px', color: '#444455' }}>Sign out</div>
          </div>
        </div>
      </div>
    </div>
  )
}