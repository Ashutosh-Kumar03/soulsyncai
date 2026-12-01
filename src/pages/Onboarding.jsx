import { useState } from 'react'
import { supabase } from '../lib/supabase'

const PROFESSIONS = [
  'Student', 'Engineer', 'Designer', 'Entrepreneur',
  'Doctor', 'Teacher', 'Artist', 'Writer', 'Other'
]

const GOALS = [
  'Manage stress & anxiety', 'Track my mood daily',
  'Have someone to talk to', 'Grow personally',
  'Process my emotions', 'Stay motivated', 'Other'
]

export default function Onboarding({ user, onComplete }) {
  const [step, setStep] = useState(1)
  const [name, setName] = useState(user?.email?.split('@')[0] || '')
  const [city, setCity] = useState('')
  const [profession, setProfession] = useState('')
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(false)

  function toggleGoal(goal) {
    setGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    )
  }

  async function handleComplete() {
    setLoading(true)
    await supabase.from('profiles').upsert({
      id: user.id,
      email: user.email,
      name,
      city,
      profession,
      onboarded: true,
      streak_count: 0
    })

    // Save goals as memories
    for (const goal of goals) {
      await supabase.from('soul_memories').insert({
        user_id: user.id,
        memory_text: `User's goal: ${goal}`
      })
    }

    if (profession) {
      await supabase.from('soul_memories').insert({
        user_id: user.id,
        memory_text: `User is a ${profession}`
      })
    }

    if (city) {
      await supabase.from('soul_memories').insert({
        user_id: user.id,
        memory_text: `User lives in ${city}`
      })
    }

    setLoading(false)
    onComplete()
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
      background: 'radial-gradient(ellipse at 30% 40%, rgba(124,92,255,0.18) 0%, transparent 55%), radial-gradient(ellipse at 75% 20%, rgba(100,212,203,0.1) 0%, transparent 45%), #030308',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif", padding: '40px 16px'
    }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>

        {/* Progress */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '32px', justifyContent: 'center' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              height: '3px', flex: 1, maxWidth: '80px', borderRadius: '2px',
              background: i <= step ? '#7C5CFF' : 'rgba(255,255,255,0.1)',
              transition: 'all 0.3s'
            }} />
          ))}
        </div>

        {/* Step 1 — Name & City */}
        {step === 1 && (
          <div style={{ animation: 'fadeUp 0.4s ease' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>👋</div>
              <h1 style={{
                fontSize: '28px', fontWeight: '700',
                background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #7C5CFF 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text', marginBottom: '8px'
              }}>Welcome to SoulSync</h1>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
                Let's get to know you a little
              </p>
            </div>

            <div style={{ background: 'rgba(12,12,30,0.7)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '24px', padding: '32px 28px', backdropFilter: 'blur(40px)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Your Name</label>
                  <input type="text" placeholder="What should I call you?" value={name}
                    onChange={e => setName(e.target.value)}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', display: 'block' }}>Your City</label>
                  <input type="text" placeholder="Where are you from?" value={city}
                    onChange={e => setCity(e.target.value)}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'rgba(124,92,255,0.5)'; e.target.style.background = 'rgba(124,92,255,0.06)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                  />
                </div>

                <button onClick={() => setStep(2)} disabled={!name}
                  style={{ width: '100%', padding: '15px', background: name ? 'linear-gradient(135deg, #7C5CFF, #5b3fd4)' : 'rgba(255,255,255,0.07)', border: 'none', borderRadius: '14px', color: '#fff', fontSize: '15px', fontWeight: '600', cursor: name ? 'pointer' : 'not-allowed', fontFamily: 'inherit', boxSizing: 'border-box', boxShadow: name ? '0 0 30px rgba(124,92,255,0.3)' : 'none', transition: 'all 0.2s' }}>
                  Continue →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Profession */}
        {step === 2 && (
          <div style={{ animation: 'fadeUp 0.4s ease' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>💼</div>
              <h1 style={{ fontSize: '28px', fontWeight: '700', background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #7C5CFF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '8px' }}>What do you do?</h1>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>This helps me understand your world better</p>
            </div>

            <div style={{ background: 'rgba(12,12,30,0.7)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '24px', padding: '32px 28px', backdropFilter: 'blur(40px)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                {PROFESSIONS.map(p => (
                  <button key={p} onClick={() => setProfession(p)}
                    style={{
                      padding: '10px 18px', borderRadius: '20px',
                      border: profession === p ? '1px solid #7C5CFF' : '1px solid rgba(255,255,255,0.1)',
                      background: profession === p ? 'rgba(124,92,255,0.2)' : 'rgba(255,255,255,0.04)',
                      color: profession === p ? '#fff' : 'rgba(255,255,255,0.5)',
                      fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit',
                      transition: 'all 0.2s'
                    }}>
                    {p}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setStep(1)}
                  style={{ padding: '15px 20px', background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', color: 'rgba(255,255,255,0.4)', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit' }}>
                  ←
                </button>
                <button onClick={() => setStep(3)}
                  style={{ flex: 1, padding: '15px', background: 'linear-gradient(135deg, #7C5CFF, #5b3fd4)', border: 'none', borderRadius: '14px', color: '#fff', fontSize: '15px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', boxSizing: 'border-box', boxShadow: '0 0 30px rgba(124,92,255,0.3)' }}>
                  Continue →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 — Goals */}
        {step === 3 && (
          <div style={{ animation: 'fadeUp 0.4s ease' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎯</div>
              <h1 style={{ fontSize: '28px', fontWeight: '700', background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 50%, #7C5CFF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '8px' }}>What brings you here?</h1>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Select all that apply</p>
            </div>

            <div style={{ background: 'rgba(12,12,30,0.7)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '24px', padding: '32px 28px', backdropFilter: 'blur(40px)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {GOALS.map(goal => (
                  <button key={goal} onClick={() => toggleGoal(goal)}
                    style={{
                      padding: '13px 16px', borderRadius: '12px', textAlign: 'left',
                      border: goals.includes(goal) ? '1px solid #7C5CFF' : '1px solid rgba(255,255,255,0.08)',
                      background: goals.includes(goal) ? 'rgba(124,92,255,0.15)' : 'rgba(255,255,255,0.04)',
                      color: goals.includes(goal) ? '#fff' : 'rgba(255,255,255,0.5)',
                      fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit',
                      display: 'flex', alignItems: 'center', gap: '10px',
                      transition: 'all 0.2s'
                    }}>
                    <span style={{ fontSize: '16px' }}>
                      {goals.includes(goal) ? '✅' : '○'}
                    </span>
                    {goal}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setStep(2)}
                  style={{ padding: '15px 20px', background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', color: 'rgba(255,255,255,0.4)', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit' }}>
                  ←
                </button>
                <button onClick={handleComplete} disabled={loading}
                  style={{ flex: 1, padding: '15px', background: loading ? 'rgba(124,92,255,0.3)' : 'linear-gradient(135deg, #7C5CFF, #5b3fd4)', border: 'none', borderRadius: '14px', color: '#fff', fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', boxSizing: 'border-box', boxShadow: '0 0 30px rgba(124,92,255,0.3)' }}>
                  {loading ? 'Setting up...' : "✦ Let's Begin!"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        html, body { height: auto !important; overflow: auto !important; }
        * { box-sizing: border-box; }
        input::placeholder { color: rgba(255,255,255,0.2); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}