import { useState } from 'react'

export default function Message({ role, content }) {
  const isUser = role === 'user'
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function formatContent(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08);padding:2px 6px;border-radius:4px;font-size:13px;color:#a5b4fc">$1</code>')
      .replace(/\n/g, '<br/>')
  }

  return (
    <div style={{
      padding: '16px 20px',
      maxWidth: '800px',
      margin: '0 auto',
      display: 'flex',
      gap: '14px',
      flexDirection: isUser ? 'row-reverse' : 'row',
      alignItems: 'flex-start',
      animation: 'fadeIn 0.3s ease'
    }}>
      {/* Avatar */}
      <div style={{
        width: '32px', height: '32px', borderRadius: '10px',
        flexShrink: 0, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: '14px', marginTop: '2px',
        background: isUser
          ? 'linear-gradient(135deg, #ff6b9d, #c44dff)'
          : 'linear-gradient(135deg, #7c6fff, #5b4fd8)',
        boxShadow: isUser ? 'none' : '0 0 15px rgba(124,111,255,0.2)'
      }}>
        {isUser ? '👤' : '🌙'}
      </div>

      {/* Content */}
      <div style={{ flex: 1, maxWidth: 'calc(100% - 46px)' }}>
        <div style={{
          fontSize: '12px', fontWeight: '600',
          color: '#444455', marginBottom: '6px',
          display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          {isUser ? 'You' : 'SoulSync AI'}
          {!isUser && (
            <span style={{
              fontSize: '10px', background: 'rgba(124,111,255,0.15)',
              color: '#7c6fff', border: '1px solid rgba(124,111,255,0.2)',
              padding: '2px 8px', borderRadius: '20px', fontWeight: '500'
            }}>✦ Emotional AI</span>
          )}
        </div>

        {isUser ? (
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px 2px 12px 12px',
            padding: '12px 16px',
            fontSize: '14px', lineHeight: '1.7',
            color: '#ececec', display: 'inline-block',
            maxWidth: '100%'
          }}>
            {content}
          </div>
        ) : (
          <div>
            <div
              style={{
                fontSize: '14px', lineHeight: '1.8',
                color: '#d4d4e8', whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}
              dangerouslySetInnerHTML={{ __html: formatContent(content) }}
            />
            <div style={{
              display: 'flex', gap: '6px', marginTop: '10px'
            }}>
              <button
                onClick={copy}
                style={{
                  background: 'none', border: 'none',
                  color: '#444455', fontSize: '12px',
                  cursor: 'pointer', padding: '4px 8px',
                  borderRadius: '6px', transition: 'all 0.15s',
                  fontFamily: 'inherit', display: 'flex',
                  alignItems: 'center', gap: '4px'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                {copied ? '✓ Copied' : '📋 Copy'}
              </button>
              <button
                style={{
                  background: 'none', border: 'none',
                  color: '#444455', fontSize: '12px',
                  cursor: 'pointer', padding: '4px 8px',
                  borderRadius: '6px', fontFamily: 'inherit'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >👍</button>
              <button
                style={{
                  background: 'none', border: 'none',
                  color: '#444455', fontSize: '12px',
                  cursor: 'pointer', padding: '4px 8px',
                  borderRadius: '6px', fontFamily: 'inherit'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >👎</button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}