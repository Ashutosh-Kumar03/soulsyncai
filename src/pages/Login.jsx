import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      o: Math.random(),
      speed: Math.random() * 0.005 + 0.002,
      phase: Math.random() * Math.PI * 2,
    }))

    let frame
    let t = 0
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.01
      stars.forEach(s => {
        const opacity = 0.1 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed * 100 + s.phase))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${opacity})`
        ctx.fill()
      })
      frame = requestAnimationFrame(draw)
    }
    draw()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, [])

  async function handleAuth() {
    if (!email || !password) { setError('Please enter email and password'); return }
    setLoading(true)
    setError('')
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          if (error.message.includes('Email not confirmed')) {
            setError('Please confirm your email first. Check your inbox!')
          } else {
            setError(error.message)
          }
          setLoading(false)
          return
        }
      } else {
        if (!name) { setError('Please enter your name'); setLoading(false); return }
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin }
        })
        if (error) throw error
        if (data?.user && !data?.session) {
          setError('Account created! Check your email and click the confirmation link to login.')
          setLoading(false)
          return
        }
        if (data?.user && data?.session) {
          await supabase.from('profiles').insert({ id: data.user.id, email, name, streak_count: 0 })
        }
      }
    } catch (err) { setError(err.message) }
    setLoading(false)
  }

  async function handleForgotPassword() {
    if (!email) { setError('Please enter your email first'); return }
    
    // Biometric/Device verification
    try {
      if (window.PublicKeyCredential) {
        // Check if biometric is available
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
        if (available) {
          // Ask for biometric verification
          const credential = await navigator.credentials.get({
            publicKey: {
              challenge: new Uint8Array(32),
              timeout: 60000,
              userVerification: 'required',
              rpId: window.location.hostname,
            }
          })
          if (!credential) {
            setError('Biometric verification failed')
            return
          }
        }
      }
    } catch (err) {
      // User cancelled biometric — stop
      setError('Verification cancelled. Please try again.')
      return
    }
  
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    })
    if (error) {
      setError(error.message)
    } else {
      setError('Password reset link sent! Check your email.')
    }
    setLoading(false)
  }

  async function handleGoogleAuth() {
    setError('')
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    })
    if (error) setError(error.message)
  }

  return (
    <div style={{
        minHeight: '100dvh', 
      background: 'radial-gradient(ellipse at 30% 40%, rgba(124,92,255,0.18) 0%, transparent 55%), radial-gradient(ellipse at 75% 20%, rgba(100,212,203,0.1) 0%, transparent 45%), radial-gradient(ellipse at 60% 80%, rgba(247,201,124,0.06) 0%, transparent 40%), #030308',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif", position: 'relative',
      padding: '40px 16px',
      overflowY: 'auto',
  WebkitOverflowScrolling: 'touch',
    }}>
      {/* Noise */}
      <div className="noise" />

      {/* Stars canvas */}
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

      {/* Nebula orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,92,255,0.12) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'floatOrb 20s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(100,212,203,0.08) 0%, transparent 70%)', filter: 'blur(60px)', animation: 'floatOrb 25s ease-in-out infinite reverse' }} />
        <div style={{ position: 'absolute', top: '40%', right: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(247,201,124,0.06) 0%, transparent 70%)', filter: 'blur(40px)', animation: 'floatOrb 18s ease-in-out infinite 5s' }} />
      </div>

      {/* Main content */}
      <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1, animation: 'fadeUp 0.8s ease forwards', paddingTop: '12px', paddingBottom: '24px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '24px',
              overflow: 'hidden', margin: '0 auto',
              boxShadow: '0 0 0 1px rgba(124,92,255,0.3), 0 0 40px rgba(124,92,255,0.4), 0 0 80px rgba(124,92,255,0.15)',
              animation: 'glow 4s ease-in-out infinite'
            }}>
              <img src="/SoulSyncAI.png" alt="SoulSync AI"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => {
                  e.target.parentNode.style.background = 'linear-gradient(135deg, #7C5CFF, #5b3fd4)'
                  e.target.style.display = 'none'
                  const span = document.createElement('div')
                  span.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:40px'
                  span.textContent = '🌀'
                  e.target.parentNode.appendChild(span)
                }}
              />
            </div>
            {/* Orbit ring */}
            <div style={{ position: 'absolute', top: '-12px', left: '-12px', right: '-12px', bottom: '-12px', borderRadius: '50%', border: '1px solid rgba(124,92,255,0.2)', animation: 'spinRing 12s linear infinite' }} />
<div style={{ position: 'absolute', top: '-24px', left: '-24px', right: '-24px', bottom: '-24px', borderRadius: '50%', border: '1px dashed rgba(124,92,255,0.1)', animation: 'spinRing 20s linear infinite reverse' }} />
          </div>

          <h1 style={{
            fontSize: 'clamp(26px, 6vw, 32px', fontWeight: '700', letterSpacing: '-0.5px',
            background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #7C5CFF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', marginBottom: '8px'
          }}>SoulSync AI</h1>

          <p style={{
            fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)', fontWeight: '400'
          }}>Your soul, finally understood</p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(12,12,30,0.7)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '24px', padding: 'clamp(24px, 5vw, 40px) clamp(20px, 5vw, 36px)',
          backdropFilter: 'blur(40px)',
          boxShadow: '0 0 0 1px rgba(124,92,255,0.08), 0 32px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)'
        }}>
          {/* Tab switcher */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '4px', marginBottom: '24px', gap: '4px' }}>
            {['Sign In', 'Sign Up'].map((tab, i) => (
              <button key={i}
                onClick={() => { setIsLogin(i === 0); setError('') }}
                style={{
                  flex: 1, padding: '9px', border: 'none', borderRadius: '9px',
                  fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                  fontFamily: 'inherit', transition: 'all 0.2s',
                  background: (isLogin ? i === 0 : i === 1) ? 'linear-gradient(135deg, #7C5CFF, #5b3fd4)' : 'transparent',
                  color: (isLogin ? i === 0 : i === 1) ? '#fff' : 'rgba(255,255,255,0.4)',
                  boxShadow: (isLogin ? i === 0 : i === 1) ? '0 2px 8px rgba(124,92,255,0.4)' : 'none'
                }}>
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {!isLogin && (
              <div>
                <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Full Name</label>
                <input type="text" placeholder="Your name" value={name}
                  onChange={e => setName(e.target.value)}
                  className="premium-input"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontFamily: 'inherit', fontSize: '16px', outline: 'none', padding: '13px 16px', width: '100%', transition: 'all 0.2s', boxSizing: 'border-box' }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                />
              </div>
            )}

            <div>
              <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Email Address</label>
              <input type="email" placeholder="you@example.com" value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontFamily: 'inherit', fontSize: '16px', outline: 'none', padding: '13px 16px', width: '100%', transition: 'all 0.2s', boxSizing: 'border-box' }}
                onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Password</label>
              <input type="password" placeholder="••••••••" value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#F0F0FF', fontFamily: 'inherit', fontSize: '16px', outline: 'none', padding: '13px 16px', width: '100%', transition: 'all 0.2s', boxSizing: 'border-box' }}
                onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
              />
            </div>

            {isLogin && (
  <div style={{ textAlign: 'right', marginTop: '-8px' }}>
    <span
      onClick={() => window.location.href = '/forgot-password'}
      style={{ fontSize: '12px', color: 'rgba(124,92,255,0.8)', cursor: 'pointer', letterSpacing: '0.02em' }}
    >
      Forgot password?
    </span>
  </div>
)}

            {error && (
              <div style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', borderRadius: '10px', padding: '11px 14px', fontSize: '13px', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>⚠️</span> {error}
              </div>
            )}

            <button onClick={handleAuth} disabled={loading}
              style={{
                width: '100%', padding: '15px',
                background: loading ? 'rgba(124,92,255,0.3)' : 'linear-gradient(135deg, #7C5CFF 0%, #5b3fd4 50%, #4527a0 100%)',
                border: 'none', borderRadius: '14px', color: '#fff',
                fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', letterSpacing: '0.02em',
                transition: 'all 0.3s', marginTop: '4px',
                boxShadow: loading ? 'none' : '0 0 30px rgba(124,92,255,0.4), 0 4px 20px rgba(0,0,0,0.3)',
                position: 'relative', overflow: 'hidden', boxSizing: 'border-box'
              }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                  Please wait...
                </span>
              ) : (
                <span>✦ {isLogin ? 'Continue Your Journey' : 'Begin Your Journey'}</span>
              )}
            </button>


            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '4px 0' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em' }}>or</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
            </div>

            <button onClick={handleGoogleAuth}
              style={{
                width: '100%', padding: '13px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '14px', color: '#fff',
                fontSize: '14px', fontWeight: '500',
                cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '10px',
                transition: 'all 0.2s', boxSizing: 'border-box'
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
            >
              <svg width="18" height="18" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-9 20-20 0-1.3-.1-2.7-.4-4z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 18.9 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5.1l-6.2-5.2C29.4 35.5 26.8 36 24 36c-5.2 0-9.6-2.9-11.3-7.1l-6.5 5C9.8 39.7 16.4 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.9 2.5-2.6 4.6-4.8 6l6.2 5.2C40.5 35.5 44 30.1 44 24c0-1.3-.1-2.7-.4-4z"/>
              </svg>
              Continue with Google
            </button>
          </div>
        </div>

          

        {/* Features row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(16px, 5vw, 28px)', marginTop: '24px', animation: 'fadeIn 1s 0.5s both' }}>
          {[
            { icon: '🧠', label: 'Soul Memory' },
            { icon: '🫀', label: 'Mood Tracking' },
            { icon: '✦', label: 'Always Here' },
          ].map((f, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '18px', marginBottom: '4px' }}>{f.icon}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{f.label}</div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,0.15)', marginTop: '16px', letterSpacing: '0.05em' }}>
  By continuing, you agree to our{' '}
  <a href="/terms.html" style={{ color: 'rgba(124,92,255,0.7)', textDecoration: 'none' }}>Terms</a>
  {' & '}
  <a href="/privacy.html" style={{ color: 'rgba(124,92,255,0.7)', textDecoration: 'none' }}>Privacy Policy</a>
</p>
      </div>
    


  <style>{`
  html, body { 
  height: auto !important; 
  overflow: auto !important; 
  min-height: 100%;
}
#root {
  height: auto !important;
  min-height: 100vh;
}
    * { box-sizing: border-box; }
    input { -webkit-appearance: none; }
    input::placeholder { color: rgba(255,255,255,0.2); }
    @keyframes spinBtn { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
    @keyframes spin { from { transform: translate(-50%,-50%) rotate(0deg) } to { transform: translate(-50%,-50%) rotate(360deg) } }
    @keyframes spinRing { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
    @keyframes glow {
      0%,100% { box-shadow: 0 0 0 1px rgba(124,92,255,0.3), 0 0 40px rgba(124,92,255,0.4), 0 0 80px rgba(124,92,255,0.15); }
      50% { box-shadow: 0 0 0 1px rgba(124,92,255,0.5), 0 0 60px rgba(124,92,255,0.6), 0 0 120px rgba(124,92,255,0.25); }
    }
    @keyframes floatOrb {
      0%,100% { transform: translate(0,0) scale(1); }
      33% { transform: translate(20px,-15px) scale(1.05); }
      66% { transform: translate(-15px,20px) scale(0.97); }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
  `}</style>
</div>
)
}