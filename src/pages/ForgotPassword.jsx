import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  async function handleContinue() {
    if (!email) { setError('Please enter your email'); return }
    setLoading(true)
    setError('')

    // Try biometric first
    let biometricPassed = false
    try {
      if (window.PublicKeyCredential) {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
        if (available) {
          try {
            await navigator.credentials.get({
              publicKey: {
                challenge: crypto.getRandomValues(new Uint8Array(32)),
                timeout: 60000,
                userVerification: 'required',
                rpId: window.location.hostname,
              }
            })
            biometricPassed = true
          } catch (e) {
            // No passkey or cancelled — send reset link
          }
        }
      }
    } catch (e) {}

    // Send reset link — whether biometric passed or not
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    })

    if (error) {
      setError(error.message)
    } else {
      setSent(true)
    }
    setLoading(false)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '12px', color: '#F0F0FF',
    fontFamily: 'inherit', fontSize: '16px',
    outline: 'none', padding: '13px 16px',
    width: '100%', boxSizing: 'border-box',
    transition: 'all 0.2s'
  }

  return (
    <div style={{
      minHeight: '100dvh', overflowY: 'auto',
      background: 'radial-gradient(ellipse at 30% 40%, rgba(124,92,255,0.18) 0%, transparent 55%), #030308',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif", padding: '40px 16px'
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>
            {sent ? '📬' : '🔐'}
          </div>
          <h1 style={{
            fontSize: '26px', fontWeight: '700',
            background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #7C5CFF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', marginBottom: '8px'
          }}>
            {sent ? 'Check your email' : 'Forgot Password'}
          </h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
            {sent
              ? `We sent a reset link to ${email}. Click it to set a new password.`
              : 'Enter your email — we will send you a reset link'}
          </p>
        </div>

        <div style={{
          background: 'rgba(12,12,30,0.7)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '24px', padding: '32px 28px',
          backdropFilter: 'blur(40px)',
          boxShadow: '0 32px 64px rgba(0,0,0,0.5)'
        }}>
          {!sent ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Email Address</label>
                <input type="email" placeholder="you@example.com" value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleContinue()}
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                />
              </div>

              {error && (
                <div style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', borderRadius: '10px', padding: '11px 14px', fontSize: '13px', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  ⚠️ {error}
                </div>
              )}

              <button onClick={handleContinue} disabled={loading}
                style={{
                  width: '100%', padding: '15px',
                  background: loading ? 'rgba(124,92,255,0.3)' : 'linear-gradient(135deg, #7C5CFF, #5b3fd4)',
                  border: 'none', borderRadius: '14px', color: '#fff',
                  fontSize: '15px', fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit', boxSizing: 'border-box',
                  boxShadow: '0 0 30px rgba(124,92,255,0.3)'
                }}>
                {loading ? 'Sending...' : '✦ Send Reset Link'}
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
              <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '20px' }}>
                Reset link sent! Check your inbox and click the link to set a new password.
              </div>
              <button
                onClick={() => { setSent(false); setEmail(''); setError('') }}
                style={{
                  background: 'none', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px', color: 'rgba(255,255,255,0.4)',
                  fontSize: '13px', padding: '8px 20px',
                  cursor: 'pointer', fontFamily: 'inherit'
                }}>
                Try different email
              </button>
            </div>
          )}
        </div>

        <p style={{ textAlign: 'center', fontSize: '12px', color: 'rgba(255,255,255,0.25)', marginTop: '20px', cursor: 'pointer' }}
          onClick={() => window.location.href = '/'}>
          ← Back to Login
        </p>
      </div>

      <style>{`
        html, body { height: auto !important; overflow: auto !important; }
        * { box-sizing: border-box; }
        input::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </div>
  )
}