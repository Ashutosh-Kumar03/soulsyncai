import { useRef, useEffect } from 'react'

export default function Input({ value, onChange, onSend, loading }) {
  const textareaRef = useRef(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px'
    }
  }, [value])

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (value.trim() && !loading) onSend(value)
    }
  }

  return (
    <div style={{ padding: '16px 20px 20px', flexShrink: 0 }}>
      <div style={{
        maxWidth: '800px', margin: '0 auto',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px', overflow: 'hidden',
        transition: 'border-color 0.2s, box-shadow 0.2s'
      }}
        onFocus={() => {}}
      >
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          padding: '14px 16px 12px', gap: '10px'
        }}>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => onChange(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Message SoulSync AI..."
            rows={1}
            style={{
              flex: 1, background: 'none', border: 'none',
              outline: 'none', fontFamily: 'inherit',
              fontSize: '14px', color: '#ececec',
              resize: 'none', lineHeight: '1.6',
              maxHeight: '200px', minHeight: '24px',
              overflowY: 'auto'
            }}
          />
          <button
            onClick={() => value.trim() && !loading && onSend(value)}
            disabled={!value.trim() || loading}
            style={{
              width: '36px', height: '36px',
              background: value.trim() && !loading
                ? 'linear-gradient(135deg, #7c6fff, #5b4fd8)'
                : 'rgba(255,255,255,0.05)',
              border: value.trim() && !loading
                ? 'none'
                : '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px', cursor: value.trim() && !loading ? 'pointer' : 'not-allowed',
              flexShrink: 0, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: '16px', color: value.trim() && !loading ? '#fff' : '#444455',
              transition: 'all 0.2s'
            }}
          >↑</button>
        </div>

        <div style={{
          padding: '0 16px 12px',
          display: 'flex', justifyContent: 'flex-end'
        }}>
          <span style={{ fontSize: '11px', color: '#333344' }}>
            Enter to send · Shift+Enter for new line
          </span>
        </div>
      </div>

      <p style={{
        textAlign: 'center', fontSize: '11px',
        color: '#333344', marginTop: '10px',
        maxWidth: '800px', margin: '10px auto 0'
      }}>
        SoulSync AI can make mistakes. Verify important information.
      </p>
    </div>
  )
}