import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleReset() {
    if (!password || !confirm) { setError('Please fill all fields'); return }
    if (password !== confirm) { setError('Passwords do not match'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      setError(error.message)
    } else {
      setMessage('Password updated! Redirecting...')
      setTimeout(() => window.location.href = '/', 2000)
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'radial-gradient(ellipse at 30% 40%, rgba(124,92,255,0.18) 0%, transparent 55%), #030308',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif", padding: '20px 16px'
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '28px', fontWeight: '700',
            background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #7C5CFF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', marginBottom: '8px'
          }}>Reset Password</h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>Enter your new password below</p>
        </div>

        <div style={{
          background: 'rgba(12,12,30,0.7)', border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '24px', padding: '32px 28px', backdropFilter: 'blur(40px)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>New Password</label>
              <input type="password" placeholder="••••••••" value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontFamily: 'inherit', fontSize: '16px', outline: 'none', padding: '13px 16px', width: '100%', boxSizing: 'border-box' }}
                onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Confirm Password</label>
              <input type="password" placeholder="••••••••" value={confirm}
                onChange={e => setConfirm(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleReset()}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontFamily: 'inherit', fontSize: '16px', outline: 'none', padding: '13px 16px', width: '100%', boxSizing: 'border-box' }}
                onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
              />
            </div>

            {error && (
              <div style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', borderRadius: '10px', padding: '11px 14px', fontSize: '13px', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>⚠️</span> {error}
              </div>
            )}

            {message && (
              <div style={{ background: 'rgba(100,212,203,0.08)', border: '1px solid rgba(100,212,203,0.25)', borderRadius: '10px', padding: '11px 14px', fontSize: '13px', color: '#64D4CB', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>✅</span> {message}
              </div>
            )}

            <button onClick={handleReset} disabled={loading}
              style={{
                width: '100%', padding: '15px',
                background: loading ? 'rgba(124,92,255,0.3)' : 'linear-gradient(135deg, #7C5CFF 0%, #5b3fd4 50%, #4527a0 100%)',
                border: 'none', borderRadius: '14px', color: '#fff',
                fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', boxSizing: 'border-box',
                boxShadow: loading ? 'none' : '0 0 30px rgba(124,92,255,0.4)'
              }}>
              {loading ? 'Updating...' : '✦ Update Password'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        html, body { height: auto !important; overflow: auto !important; }
        * { box-sizing: border-box; }
        input::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </div>
  )
}