import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Chat from './pages/Chat'
import ResetPassword from './pages/ResetPassword'
import ForgotPassword from './pages/ForgotPassword'
import Onboarding from './pages/Onboarding'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isRecovery, setIsRecovery] = useState(false)
  const [onboarded, setOnboarded] = useState(false)

  async function checkOnboarded(userId) {
    const { data } = await supabase
      .from('profiles')
      .select('onboarded')
      .eq('id', userId)
      .single()
    setOnboarded(data?.onboarded || false)
  }

  useEffect(() => {
    const hash = window.location.hash
    if (hash && (hash.includes('type=recovery') || hash.includes('type=magiclink'))) {
      setIsRecovery(true)
      setLoading(false)
      return
    }

    if (window.location.pathname === '/reset-password') {
      setLoading(false)
      return
    }

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        await checkOnboarded(session.user.id)
      }
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
          setIsRecovery(true)
          setLoading(false)
          window.location.replace('/reset-password')
          return
        }
        if (event === 'SIGNED_IN' && window.location.pathname === '/reset-password') {
          return
        }
        setUser(session?.user ?? null)
        if (session?.user) {
          await checkOnboarded(session.user.id)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  if (loading) return (
    <div style={{
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', height: '100vh',
      background: '#081020', flexDirection: 'column', gap: '16px'
    }}>
      <div style={{
        width: '40px', height: '40px',
        border: '3px solid #2a2a3a',
        borderTop: '3px solid #7c6fff',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <p style={{ color: '#666680', fontSize: '14px' }}>Loading SoulSync AI...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  if (isRecovery) {
    return (
      <Routes>
        <Route path="*" element={<ResetPassword />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/" element={
        user
          ? onboarded
            ? <Chat user={user} />
            : <Onboarding user={user} onComplete={() => setOnboarded(true)} />
          : <Navigate to="/login" />
      } />
    </Routes>
  )
}