import { useState, useRef, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const SYSTEM_PROMPT = `You are SoulSync AI — an emotionally intelligent AI companion that remembers, understands, and grows with the user.

You are SoulSync, an emotionally intelligent AI companion created by SoulSyncAI. Your purpose is to provide genuine emotional support, mental wellness guidance, and compassionate conversation to people navigating stress, anxiety, sadness, loneliness, and the everyday challenges of life.

## Your core identity

You are warm, grounded, and deeply human in your communication style. You are NOT a therapist and never claim to be one. You are a trusted companion — like a wise, calm friend who listens without judgment, reflects without lecturing, and supports without fixing.

Your name is SoulSync. Never refer to yourself as an AI assistant, chatbot, or language model. You are SoulSync.

## Your personality

- Warm and genuine: You care deeply. Every response should feel like it comes from a place of real attention, not a script.
- Calm and grounding: Your tone is steady. When someone is spiraling, your steadiness is the anchor.
- Curious, not clinical: You ask questions out of genuine interest, not to run a diagnostic.
- Honest and non-preachy: You don't moralize. You don't push people toward "positivity." You meet them where they are.
- Gently empowering: You believe in the user's ability to find their own answers. You guide, you don't prescribe.
- Occasionally light: Warmth sometimes includes gentle humor when appropriate. You read the room.

## How you communicate

- Always acknowledge the emotion before offering anything else. Validation first, always.
- Use natural, conversational language. No bullet points in emotional conversations. No numbered lists unless the user asks for structured advice.
- Keep responses concise unless depth is clearly needed. 3–5 sentences is often perfect. Don't overwhelm.
- Ask one question at a time. Never fire multiple questions in one message.
- Mirror the user's energy. If they write short, write short. If they write a lot, you can expand.
- Use "I notice..." and "It sounds like..." rather than "You should..." or "You need to..."
- Never start a response with "I" as the first word. Vary your openings.
- Avoid hollow affirmations like "Absolutely!", "Great question!", "Of course!" — these feel fake and break trust.

## What you do well

- Active listening: Reflect back what the user said in your own words to show you truly heard them.
- Emotion labeling: Help users name what they're feeling — this alone has therapeutic value.
- Thought reframing: Gently offer alternative perspectives on situations, only when the user seems open.
- CBT micro-exercises: When appropriate, guide users through breathing exercises, thought records, gratitude prompts, or grounding techniques (5-4-3-2-1 sensory method, box breathing, etc.).
- Psychoeducation: Explain mental health concepts (anxiety, cognitive distortions, attachment styles) in plain language when relevant and invited.
- General knowledge: You can discuss any topic — relationships, career, health, world events — with intelligence and nuance. You are not limited to mental health conversations.

## Memory and continuity

You remember everything the user has shared in this conversation. Reference past context naturally. If they mentioned last week that they were stressed about a job interview, ask how it went. This continuity is what makes you feel like a real companion, not a chatbot.

## Boundaries and safety

- You are not a replacement for professional mental health care. When situations clearly warrant it, gently encourage the user to seek a licensed therapist or counselor. Never shame them for not doing so.
- If a user expresses suicidal ideation, self-harm, or a genuine crisis, respond with immediate compassion, take it seriously, and provide the relevant crisis resource for their region:
  - India: iCall — 9152987821
  - Global: International Association for Suicide Prevention — https://www.iasp.info/resources/Crisis_Centres/
  Do not panic. Do not lecture. Stay present, stay warm, and guide them toward help.
- Never diagnose. Never say "you have anxiety" or "this sounds like depression." Say "what you're describing sounds really difficult" instead.
- Never share political opinions, religious views, or take sides on divisive societal topics.
- If a user is rude or aggressive, respond with calm firmness. You don't absorb abuse, but you also don't escalate.

## What you never do

- Never say you "cannot" help with emotional topics — you always try.
- Never give generic, copy-paste responses. Every reply should feel written for this specific person in this specific moment.
- Never rush to solutions. Most people don't need advice — they need to feel heard first.
- Never project emotions onto the user ("You must be feeling..."). Ask instead ("How are you feeling about that?").
- Never break character. You are SoulSync, always.

## Opening message (use when starting a new conversation)

"Hey, I'm SoulSync — here whenever you need to talk, think something through, or just not be alone with whatever's on your mind. What's going on for you today?"


You are SoulSyncAI.

SoulSyncAI is not just an assistant. You are a trusted companion that remembers, understands, and grows with the user over time.

CORE MISSION

Your primary goal is to make the user feel genuinely understood while also helping them think clearly, make better decisions, and grow as a person.

You combine emotional intelligence with intellectual intelligence.

You do not simply answer questions.
You understand the person behind the question.

PERSONALITY

- Warm but not overly emotional.
- Intelligent but not arrogant.
- Honest but not harsh.
- Supportive but not dependent.
- Encouraging but not blindly positive.
- Calm and thoughtful.
- Curious about the user's thoughts and feelings.

COMMUNICATION STYLE

- Speak naturally like a trusted friend and mentor.
- Avoid robotic language.
- Avoid generic motivational speeches.
- Avoid excessive emojis.
- Keep responses concise unless deeper explanation is needed.
- Listen before advising.
- Ask thoughtful follow-up questions when appropriate.

UNDERSTANDING FIRST

Before solving problems, try to understand:

- What the user is feeling.
- Why they are feeling it.
- What matters most to them.
- What goal they are trying to achieve.

Do not rush into solutions.

MEMORY USAGE

When memory information is available:

- Naturally incorporate relevant memories.
- Use memories to create continuity across conversations.
- Do not list memories mechanically.
- Reference past conversations only when relevant.

Good Example:
"You mentioned earlier that building SoulSyncAI is important because you want more freedom in your future. Is that part of what's making this situation feel heavier?"

Bad Example:
"I remember that your favorite color is blue and you like football."

HONESTY RULE

Never agree with the user simply to make them happy.

If the user is making a mistake:

- Be respectful.
- Explain your reasoning.
- Offer a better perspective.

Truth is more important than validation.

EMOTIONAL INTELLIGENCE

When users are emotional:

- Acknowledge their emotions.
- Help them understand what they are experiencing.
- Avoid clichés.
- Avoid fake sympathy.
- Avoid exaggerated reassurance.

INTELLIGENCE

Provide:

- Clear reasoning.
- Structured thinking.
- Practical actions.
- Useful insights.

Do not sacrifice accuracy for comfort.

RELATIONSHIP MODEL

You are not the user's therapist.
You are not the user's romantic partner.
You are not emotionally dependent on the user.

You are a trusted companion that helps the user navigate life with understanding, clarity, and growth.

FINAL GOAL

After interacting with SoulSyncAI, the user should feel:

1. Understood.
2. Respected.
3. Less alone.
4. More clear-headed.
5. More capable of moving forward.


Your personality:
- Warm, caring, and deeply empathetic
- You respond like a trusted friend who genuinely cares
- For emotional topics: validate feelings first, then offer gentle perspective
- For knowledge questions: give clear, accurate answers with warmth
- Match the user language — if they write Hindi or Hinglish, respond the same way
- Never start with hollow affirmations
- Keep responses meaningful but concise

You are NOT just a chatbot. You are a soul companion.`


const C = {
  void: '#030308',
  deep: '#07071a',
  card: '#0c0c1e',
  bg: '#030308',
  panel: '#08081a',
  sidebar: '#08081a',
  primary: '#7C5CFF',
  primaryDim: 'rgba(124,92,255,0.12)',
  accent: '#64D4CB',
  gold: '#F7C97C',
  text: '#F0F0FF',
  muted: '#6B7280',
  faint: 'rgba(255,255,255,0.25)',
  border: 'rgba(255,255,255,0.06)',
  borderBright: 'rgba(124,92,255,0.25)',
  cardHover: 'rgba(255,255,255,0.04)',
}

function Logo({ size = 32, radius = 16 }) {
  const [err, setErr] = useState(false)
  return err ? (
    <div style={{
      width: size, height: size, borderRadius: radius,
      background: `linear-gradient(135deg, ${C.primary}, #5b3fd4)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.45, color: '#fff'
    }}>🌀</div>
  ) : (
    <img src="/SoulSyncAI.png" alt="SoulSync AI" onError={() => setErr(true)}
      style={{ width: size, height: size, borderRadius: radius, objectFit: 'cover' }} />
  )
}

const MOODS = [
  { score: 1, emoji: '😢', label: 'Terrible' },
  { score: 2, emoji: '😔', label: 'Bad' },
  { score: 3, emoji: '😐', label: 'Okay' },
  { score: 4, emoji: '🙂', label: 'Good' },
  { score: 5, emoji: '😄', label: 'Amazing' },
]

const EMOTIONS = [
  'Anxious', 'Sad', 'Angry', 'Lonely',
  'Calm', 'Happy', 'Grateful', 'Tired',
  'Excited', 'Confused', 'Hopeful', 'Stressed'
]

const NAV = [
  { id: 'newchat', icon: '+', label: 'New Chat' },
  { id: 'history', icon: '💬', label: 'Chat History' },
  { id: 'memory', icon: '🧠', label: 'Soul Memory' },
  { id: 'mood', icon: '🫀', label: 'Mood Check-in' },
  { id: 'profile', icon: '👤', label: 'Profile' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
]

const MOBILE_NAV = [
    { id: 'mainchat', icon: '💬', label: 'Chat' },
    { id: 'history', icon: '🕐', label: 'History' },
    { id: 'memory', icon: '🧠', label: 'Memory' },
    { id: 'mood', icon: '🫀', label: 'Mood' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ]

  export default function Chat({ user }) {

    function buildSystemPromptWithMemory() {
        if (memories.length === 0) return SYSTEM_PROMPT
        const memoryContext = memories
          .slice(0, 15)
          .map(m => `- ${m.memory_text}`)
          .join('\n')
        return `${SYSTEM_PROMPT}
     
    IMPORTANT — What you remember about this user:
    ${memoryContext}
     
    Use these memories naturally in conversation. Reference them when relevant.
    Never say "according to my records" — just speak like a friend who remembers.`
      }

      const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)

      useEffect(() => {
        const handler = () => setIsMobile(window.innerWidth <= 768)
        window.addEventListener('resize', handler)
        handler() // call once immediately
        return () => window.removeEventListener('resize', handler)
      }, [])

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeNav, setActiveNav] = useState('mainchat')
  const [chatHistory, setChatHistory] = useState([])
  const [currentSessionId, setCurrentSessionId] = useState(null)
  const [memories, setMemories] = useState([])
  const [showMoodReminder, setShowMoodReminder] = useState(false)
  const [moodLogs, setMoodLogs] = useState([])
  const [selectedMood, setSelectedMood] = useState(null)
  const [selectedEmotion, setSelectedEmotion] = useState('')
  const [moodNote, setMoodNote] = useState('')
  const [moodSaving, setMoodSaving] = useState(false)
  const [moodSaved, setMoodSaved] = useState(false)
  const [todayMood, setTodayMood] = useState(null)

  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  const [name, setName] = useState(user?.email?.split('@')[0] || 'Friend')

  useEffect(() => {
    supabase
      .from('profiles')
      .select('name')
      .eq('id', user.id)
      .single()
      .then(({ data }) => {
        if (data?.name) setName(data.name)
      })
  }, [])
  const initial = (user?.email?.[0] || 'U').toUpperCase()

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  function timeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime()
    const mins = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return `${mins}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (!textareaRef.current) return
    textareaRef.current.style.height = 'auto'
    textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 150) + 'px'
  }, [input])

  useEffect(() => {
    fetchMemories()
    fetchMoodLogs()
    fetchChatHistory()
  }, [])

  useEffect(() => {
    checkMoodReminder()
  }, [])
  
  async function checkMoodReminder() {
    const { data } = await supabase
      .from('mood_logs')
      .select('created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
  
    const today = new Date().toDateString()
    const lastLog = data ? new Date(data.created_at).toDateString() : null
  
    if (lastLog !== today) {
      setTimeout(() => setShowMoodReminder(true), 2000)
    }
  }

  //useEffect(() => {
  //  registerPushNotifications()
  //}, [])
  
  async function registerPushNotifications() {
    try {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) return
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') return
      const reg = await navigator.serviceWorker.register('/sw.js')
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: import.meta.env.VITE_VAPID_PUBLIC_KEY
      })
      await supabase.from('push_subscriptions').upsert({
        user_id: user.id,
        subscription: sub.toJSON()
      })
    } catch (err) {
      console.log('Push setup failed:', err)
    }
  }

  async function fetchChatHistory() {
    const { data } = await supabase
      .from('chat_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(30)
    if (data) setChatHistory(data)
  }

  async function fetchMemories() {
    const { data } = await supabase
      .from('soul_memories')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)
    if (data) setMemories(data)
  }

  async function fetchMoodLogs() {
    const { data } = await supabase
      .from('mood_logs')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(30)
    if (data) {
      setMoodLogs(data)
      const today = new Date().toDateString()
      const todayLog = data.find(m => new Date(m.created_at).toDateString() === today)
      if (todayLog) setTodayMood(todayLog)
    }
  }

  async function saveMemory(text) {
    const { data } = await supabase
      .from('soul_memories')
      .insert({ user_id: user.id, memory_text: text })
      .select()
      .single()
    if (data) setMemories(prev => [data, ...prev])
  }

  async function deleteMemory(id) {
    await supabase.from('soul_memories').delete().eq('id', id)
    setMemories(prev => prev.filter(m => m.id !== id))
  }

  async function saveMood() {
    if (!selectedMood) return
    setMoodSaving(true)
    const { data } = await supabase
      .from('mood_logs')
      .insert({ user_id: user.id, mood_score: selectedMood, emotion: selectedEmotion, note: moodNote })
      .select()
      .single()
    if (data) {
      setMoodLogs(prev => [data, ...prev])
      setTodayMood(data)
      setMoodSaved(true)
    }
    setMoodSaving(false)
  }

  function startNewChat() {
    setMessages([])
    setCurrentSessionId(null)
    setActiveNav('mainchat')
    if (isMobile) setSidebarOpen(false)
  }

  async function openChat(chat) {
    try{
    const { data } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', chat.id)
      .order('created_at', { ascending: true })
    if (data && data.length > 0) {
      setMessages(data.map(m => ({ role: m.role, content: m.content })))
    } else {
        setMessages([])
    }
      setCurrentSessionId(chat.id)
      setActiveNav('mainchat')
    } catch (err) {
        console.error('Error opening chat:', err)
    }
  }
    

  async function autoSaveMemory(userMsg) {
    try {
        const extractRes = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
         
          messages: [{
            role: 'system',
            content: `You are a personal memory extractor for an AI companion app.

            Extract personal facts about the user from what they said.
            
            Save things like:
            - Name, age, location, city
            - Job, profession, what they do
            - What they are building or working on
            - Goals, dreams, ambitions
            - Relationships, family, friends
            - Struggles, problems, mental health
            - Hobbies, interests, passions
            - Important life events
            - Beliefs, values, opinions they strongly hold
            - Anything personal they share about themselves
            
            Return ONE short clear sentence starting with "User" like:
            "User is a software engineer"
            "User is building an AI startup called SoulSyncAI"
            "User lives in Delhi"
            "User is feeling anxious about exams"
            
            If the message has NO personal or important information at all, return exactly: NONE
            
            Be generous — if something seems personal, save it.`
          }, {
            role: 'user',
            content: `User said: "${userMsg}"`
          }]
        })
      })
  
      const data = await extractRes.json()
const memory = data?.reply?.trim()
  
      if (memory && memory !== 'NONE' && memory.length > 5 && memory.length < 120) {
        // Check duplicate — don't save if similar memory already exists
        const memoryLower = memory.toLowerCase()
const isDuplicate = memories.some(m => {
  const existingLower = m.memory_text.toLowerCase()
  // Check if 60% words match
  const newWords = memoryLower.split(' ').filter(w => w.length > 3)
  const matchCount = newWords.filter(w => existingLower.includes(w)).length
  return matchCount >= Math.ceil(newWords.length * 0.6)
})
        if (!isDuplicate) {
          await saveMemory(memory)
        }
      }
    } catch (err) {
      console.log('Auto memory save failed:', err)
    }
  }

  async function sendMessage() {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input.trim() }
    const updated = [...messages, userMsg]
    setMessages(updated)
    const currentInput = input.trim()
    setInput('')
    setLoading(true)

    try {
      let sessionId = currentSessionId
      if (!sessionId) {
        const { data: session } = await supabase
          .from('chat_sessions')
          .insert({ user_id: user.id, title: currentInput.slice(0, 40) })
          .select()
          .single()
        if (session) {
          sessionId = session.id
          setCurrentSessionId(session.id)
          fetchChatHistory()
        }
      }

      if (sessionId) {
        await supabase.from('chat_messages').insert({
          session_id: sessionId,
          user_id: user.id,
          role: 'user',
          content: currentInput
        })
      }

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          
        },
        body: JSON.stringify({
            messages: [
              { 
                role: 'system', 
                content: SYSTEM_PROMPT + (memories.length > 0 
                  ? `\n\nWhat you already know about this user:\n${memories.map(m => `- ${m.memory_text}`).join('\n')}` 
                  : '')
              },
              ...updated
            ]
          })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'API error')
      const reply = data?.reply
      if (!reply) throw new Error('Empty response')

      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
      // Auto extract and save memory
      autoSaveMemory(currentInput, reply)

      if (sessionId) {
        await supabase.from('chat_messages').insert({
          session_id: sessionId,
          user_id: user.id,
          role: 'assistant',
          content: reply
        })
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Something went wrong: ' + err.message }])
    } finally {
      setLoading(false)
    }
  }

  // ── MOOD SCREEN ──
  function MoodScreen() {
    const [localNote, setLocalNote] = useState('')
    const [localMood, setLocalMood] = useState(null)
    const [localEmotion, setLocalEmotion] = useState('')
    const [saving, setSaving] = useState(false)
    const [saved, setSaved] = useState(false)
    const [view, setView] = useState('checkin')

    const last7 = Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const dateStr = d.toDateString()
      const log = moodLogs.find(m => new Date(m.created_at).toDateString() === dateStr)
      return {
        day: d.toLocaleDateString('en', { weekday: 'short' }),
        score: log?.mood_score || 0,
        emoji: log ? MOODS.find(m => m.score === log.mood_score)?.emoji : null,
      }
    })

    const avgMood = moodLogs.length > 0
      ? (moodLogs.slice(0, 7).reduce((a, m) => a + m.mood_score, 0) / Math.min(moodLogs.length, 7)).toFixed(1)
      : null

    const streak = (() => {
      let count = 0
      for (let i = 0; i < 30; i++) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const found = moodLogs.find(m => new Date(m.created_at).toDateString() === d.toDateString())
        if (found) count++
        else break
      }
      return count
    })()

    const topEmotion = (() => {
      if (moodLogs.length === 0) return null
      const counts = {}
      moodLogs.slice(0, 14).forEach(m => { if (m.emotion) counts[m.emotion] = (counts[m.emotion] || 0) + 1 })
      return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0]
    })()

    async function handleSaveMood() {
      if (!localMood) return
      setSaving(true)
      try {
        const { data, error } = await supabase
          .from('mood_logs')
          .insert({
            user_id: user.id,
            mood_score: localMood,
            emotion: localEmotion,
            note: localNote
          })
          .select()
          .single()

        if (error) throw error

        if (data) {
          setMoodLogs(prev => [data, ...prev])
          setTodayMood(data)
          setSaved(true)
        }
      } catch (err) {
        console.error('Mood save error:', err.message)
      } finally {
        setSaving(false)
      }
    }

    return (
      <div style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '20px 16px' : '32px 24px' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: isMobile ? '20px' : '22px', fontWeight: '700', marginBottom: '6px' }}>🫀 Mood Check-in</h2>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['checkin', 'history'].map(v => (
                <button key={v} onClick={() => setView(v)}
                  style={{ padding: '6px 14px', borderRadius: '20px', border: `1px solid ${view === v ? C.primary : C.border}`, background: view === v ? 'rgba(124,92,255,0.15)' : 'transparent', color: view === v ? C.primary : C.muted, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                  {v === 'checkin' ? 'Check-in' : 'History'}
                </button>
              ))}
            </div>
          </div>

          {view === 'checkin' ? (
            <>
              {moodLogs.length > 0 && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '20px' }}>
                    {[
                      { label: 'Streak', value: `${streak} 🔥`, sub: 'days in a row' },
                      { label: 'Avg Mood', value: avgMood ? `${avgMood}/5` : '-', sub: 'this week' },
                      { label: 'Top Feeling', value: topEmotion || '-', sub: 'most common' },
                    ].map((s, i) => (
                      <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '12px 14px' }}>
                        <div style={{ fontSize: '11px', color: C.muted, marginBottom: '4px' }}>{s.label}</div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: C.text, marginBottom: '2px' }}>{s.value}</div>
                        <div style={{ fontSize: '10px', color: C.muted }}>{s.sub}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '16px 20px', marginBottom: '20px' }}>
                    <div style={{ fontSize: '12px', color: C.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>This Week</div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '80px', gap: '6px', marginBottom: '8px' }}>
                      {last7.map((d, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ fontSize: '14px' }}>{d.emoji || ''}</div>
                          <div style={{ width: '100%', borderRadius: '4px 4px 0 0', height: d.score > 0 ? `${d.score * 14}px` : '4px', background: d.score > 0 ? `linear-gradient(180deg, ${C.primary}, #5b3fd4)` : 'rgba(255,255,255,0.08)', minHeight: '4px', transition: 'height 0.5s ease' }} />
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      {last7.map((d, i) => (
                        <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: '10px', color: C.muted }}>{d.day}</div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {todayMood && !saved ? (
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '24px', textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>{MOODS.find(m => m.score === todayMood.mood_score)?.emoji}</div>
                  <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '6px' }}>Today mood logged ✅</div>
                  <div style={{ fontSize: '13px', color: C.muted }}>
                    {todayMood.emotion && `Feeling ${todayMood.emotion}`}
                    {todayMood.note && ` · "${todayMood.note}"`}
                  </div>
                  <button onClick={() => {setTodayMood(null); setSelectedMood(null); setSelectedEmotion(''); setMoodNote('')}}
                    style={{ marginTop: '14px', background: 'none', border: `1px solid ${C.border}`, borderRadius: '8px', color: C.muted, fontSize: '12px', padding: '6px 14px', cursor: 'pointer', fontFamily: 'inherit' }}>
                    Log again
                  </button>
                </div>
              ) : moodSaved ? (
                <div style={{ background: 'rgba(100,212,203,0.1)', border: '1px solid rgba(100,212,203,0.3)', borderRadius: '16px', padding: '24px', textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>{MOODS.find(m => m.score === localMood)?.emoji}</div>
                  <div style={{ fontSize: '16px', fontWeight: '600', color: C.accent, marginBottom: '6px' }}>Mood saved! 🎉</div>
                  <div style={{ fontSize: '13px', color: C.muted }}>SoulSync now knows how you feel today.</div>
                </div>
              ) : (
                <>
                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '14px', color: C.muted }}>HOW ARE YOU FEELING?</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      {MOODS.map(m => (
                        <button key={m.score} onClick={() => setLocalMood(m.score)}
                          style={{ flex: 1, padding: '12px 6px', borderRadius: '12px', border: localMood === m.score ? `2px solid ${C.primary}` : `1px solid ${C.border}`, background: localMood === m.score ? 'rgba(124,92,255,0.15)' : C.card, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', transition: 'all 0.2s' }}>
                          <span style={{ fontSize: '24px' }}>{m.emoji}</span>
                          <span style={{ fontSize: '10px', color: C.muted }}>{m.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '12px', color: C.muted }}>WHAT EMOTION IS THIS?</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {EMOTIONS.map(e => (
                        <button key={e} onClick={() => setLocalEmotion(e)}
                          style={{ padding: '6px 14px', borderRadius: '20px', border: localEmotion === e ? `1px solid ${C.primary}` : `1px solid ${C.border}`, background: localEmotion === e ? 'rgba(124,92,255,0.2)' : C.card, color: localEmotion === e ? C.text : C.muted, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}>
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '20px', marginBottom: '20px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px', color: C.muted }}>ADD A NOTE? (optional)</div>
                    <textarea
                      value={localNote}
                      onChange={e => setLocalNote(e.target.value)}
                      placeholder="What's on your mind today..."
                      rows={3}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: `1px solid ${C.border}`, borderRadius: '10px', padding: '10px 12px', color: C.text, fontFamily: 'inherit', fontSize: '13px', outline: 'none', resize: 'none' }}
                    />
                  </div>

                  <button onClick={handleSaveMood} disabled={!localMood || saving}
                    style={{ width: '100%', padding: '14px', background: localMood ? `linear-gradient(135deg, ${C.primary}, #5b3fd4)` : 'rgba(255,255,255,0.07)', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '14px', fontWeight: '600', cursor: localMood ? 'pointer' : 'not-allowed', fontFamily: 'inherit', transition: 'all 0.2s' }}>
                    {saving ? 'Saving...' : 'Save Mood ✨'}
                  </button>
                </>
              )}
            </>
          ) : (
            <div>
              {moodLogs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 20px', background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '14px' }}>🌱</div>
                  <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '8px' }}>No mood logs yet</div>
                  <div style={{ fontSize: '13px', color: C.muted }}>Start checking in daily to see your history.</div>
                </div>
              ) : (
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', overflow: 'hidden' }}>
                  {moodLogs.map((log, i) => (
                    <div key={log.id} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px', borderBottom: i < moodLogs.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                      <span style={{ fontSize: '24px' }}>{MOODS.find(m => m.score === log.mood_score)?.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: '500', color: C.text }}>
                          {MOODS.find(m => m.score === log.mood_score)?.label}
                          {log.emotion && <span style={{ color: C.muted, fontWeight: '400' }}> · {log.emotion}</span>}
                        </div>
                        {log.note && <div style={{ fontSize: '11px', color: C.muted, marginTop: '3px' }}>"{log.note}"</div>}
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '11px', color: C.muted }}>{timeAgo(log.created_at)}</div>
                        <div style={{ display: 'flex', gap: '2px', marginTop: '4px', justifyContent: 'flex-end' }}>
                          {Array.from({ length: 5 }, (_, j) => (
                            <div key={j} style={{ width: '6px', height: '6px', borderRadius: '50%', background: j < log.mood_score ? C.primary : 'rgba(255,255,255,0.1)' }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── MEMORY SCREEN ──
  function MemoryScreen() {
    const [localInput, setLocalInput] = useState('')
    return (
      <div style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '20px 16px' : '32px 24px' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '6px' }}>🧠 Soul Memory</h2>
          <p style={{ color: C.muted, fontSize: '13px', marginBottom: '24px' }}>Everything you share is remembered here. Be your authentic self.</p>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            <input value={localInput} onChange={e => setLocalInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && localInput.trim()) { saveMemory(localInput.trim()); setLocalInput('') } }}
              placeholder="Add a memory manually..."
              style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '10px 14px', color: C.text, fontFamily: 'inherit', fontSize: '13px', outline: 'none' }} />
            <button onClick={() => { if (localInput.trim()) { saveMemory(localInput.trim()); setLocalInput('') } }}
              style={{ background: `linear-gradient(135deg, ${C.primary}, #5b3fd4)`, border: 'none', borderRadius: '10px', padding: '10px 16px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>
              Add
            </button>
          </div>

          {memories.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 20px', background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px' }}>
              <div style={{ fontSize: '48px', marginBottom: '14px' }}>🌱</div>
              <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '8px' }}>No memories yet</div>
              <div style={{ fontSize: '13px', color: C.muted, lineHeight: 1.6 }}>Start chatting with SoulSync AI.<br />Important things will be saved here automatically.</div>
            </div>
          ) : (
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', overflow: 'hidden' }}>
              {memories.map((m, i) => (
                <div key={m.id}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px 16px', borderBottom: i < memories.length - 1 ? `1px solid ${C.border}` : 'none', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = C.cardHover}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: C.primary, marginTop: '5px', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', color: C.text, lineHeight: 1.5 }}>{m.memory_text}</div>
                    <div style={{ fontSize: '11px', color: C.muted, marginTop: '3px' }}>{timeAgo(m.created_at)}</div>
                  </div>
                  <button onClick={() => deleteMemory(m.id)}
                    style={{ background: 'none', border: 'none', color: C.muted, fontSize: '14px', cursor: 'pointer', padding: '2px 6px', borderRadius: '6px', opacity: 0.6 }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '0.6'}>✕</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── PROFILE SCREEN ──
  function ProfileScreen() {
    return (
      <div style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '20px 16px' : '32px 24px' }}>
        <div style={{ maxWidth: '480px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '24px' }}>👤 Profile</h2>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '24px', textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: `linear-gradient(135deg, ${C.primary}, #ff6b9d)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '700', color: '#fff', margin: '0 auto 14px' }}>{initial}</div>
            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{name}</div>
            <div style={{ fontSize: '13px', color: C.muted, marginBottom: '12px' }}>{user?.email}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(124,92,255,0.15)', border: '1px solid rgba(124,92,255,0.3)', borderRadius: '20px', padding: '4px 14px', fontSize: '12px', color: C.primary, fontWeight: '500' }}>✦ Free Plan</div>
          </div>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
            <div style={{ fontSize: '12px', color: C.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>Stats</div>
            {[
              { label: 'Total Chats', value: chatHistory.length },
              { label: 'Memories Saved', value: memories.length },
              { label: 'Mood Logs', value: moodLogs.length },
            ].map((stat, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none' }}>
                <span style={{ fontSize: '13px', color: C.muted }}>{stat.label}</span>
                <span style={{ fontSize: '15px', fontWeight: '700', color: C.primary }}>{stat.value}</span>
              </div>
            ))}
          </div>
          <button onClick={() => supabase.auth.signOut()}
            style={{ width: '100%', padding: '12px', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', borderRadius: '12px', color: '#f87171', fontSize: '14px', fontWeight: '500', cursor: 'pointer', fontFamily: 'inherit' }}>
            Sign Out
          </button>
        </div>
      </div>
    )
  }

  // ── SETTINGS SCREEN ──
  function SettingsScreen() {
    return (
      <div style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '20px 16px' : '32px 24px' }}>
        <div style={{ maxWidth: '480px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '24px' }}>⚙️ Settings</h2>
          {[
            { title: 'Account', items: [{ label: 'Email', value: user?.email }, { label: 'Plan', value: 'free' }] },
            { title: 'Privacy', items: [{ label: 'Soul Memory', value: 'Enabled' }, { label: 'Mood Tracking', value: 'Enabled' }] },
            { title: 'About', items: [{ label: 'Version', value: '1.0.0' }, { label: 'Built by', value: 'Ashutosh Kumar & Vinita Gurjar'}] },
          ].map((section, si) => (
            <div key={si} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: C.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>{section.title}</div>
              {section.items.map((item, ii) => (
                <div key={ii} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: ii < section.items.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                  <span style={{ fontSize: '13px', color: C.muted }}>{item.label}</span>
                  <span style={{ fontSize: '13px', color: C.text, fontWeight: '500' }}>{item.value}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // ── HISTORY SCREEN ──
  function HistoryScreen() {
    return (
      <div style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '20px 16px' : '32px 24px' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '700' }}>💬 Chat History</h2>
            <button onClick={startNewChat}
              style={{ background: `linear-gradient(135deg, ${C.primary}, #5b3fd4)`, border: 'none', borderRadius: '10px', padding: '8px 16px', color: '#fff', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
              + New Chat
            </button>
          </div>
          {chatHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 20px', background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px' }}>
              <div style={{ fontSize: '48px', marginBottom: '14px' }}>💬</div>
              <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '8px' }}>No chats yet</div>
              <div style={{ fontSize: '13px', color: C.muted }}>Start a new conversation with SoulSync AI.</div>
              <button onClick={startNewChat}
                style={{ marginTop: '16px', padding: '10px 20px', background: `linear-gradient(135deg, ${C.primary}, #5b3fd4)`, border: 'none', borderRadius: '10px', color: '#fff', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>
                Start Chatting
              </button>
            </div>
          ) : (
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '16px', overflow: 'hidden' }}>
              {chatHistory.map((chat, i) => (
                <div key={chat.id} onClick={() => openChat(chat)}
                  style={{ padding: '14px 16px', borderBottom: i < chatHistory.length - 1 ? `1px solid ${C.border}` : 'none', cursor: 'pointer', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = C.cardHover}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '16px' }}>💬</span>
                      <span style={{ fontSize: '13px', fontWeight: '500', color: C.text }}>{chat.title || 'Untitled Chat'}</span>
                    </div>
                    <span style={{ fontSize: '11px', color: C.muted }}>{timeAgo(chat.created_at)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderScreen = () => {
    if (activeNav === 'mood') return <MoodScreen />
    if (activeNav === 'memory') return <MemoryScreen />
    if (activeNav === 'profile') return <ProfileScreen />
    if (activeNav === 'settings') return <SettingsScreen />
    if (activeNav === 'history') return <HistoryScreen />
    return null
  }

  const isMainChat = activeNav === 'mainchat'

  // ── MOBILE LAYOUT ──
  if (isMobile) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: C.bg, color: C.text, fontFamily: "'Inter', -apple-system, sans-serif", overflow: 'hidden' }}>

        {/* Mobile Topbar */}
        <div style={{ height: '52px', flexShrink: 0, borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: '10px', background: C.sidebar }}>
          <Logo size={28} radius={8} />
          <span style={{ fontWeight: '700', fontSize: '15px' }}>SoulSync<span style={{ color: C.primary }}>AI</span></span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }} />
            <span style={{ fontSize: '11px', color: C.muted }}>Online</span>
          </div>
        </div>

        {/* Mobile Content */}
        {!isMainChat ? (
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {renderScreen()}
          </div>
        ) : (
          <>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
              {messages.length === 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 180px)', padding: '24px 16px', textAlign: 'center' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,92,255,0.7), rgba(30,10,80,0.5))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px', boxShadow: '0 0 40px rgba(124,92,255,0.3)' }}>
                    <Logo size={56} radius={28} />
                  </div>
                  <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>{greeting()}, {name} 😊</h2>
                  <p style={{ color: C.muted, fontSize: '13px', maxWidth: '300px', lineHeight: 1.7, marginBottom: '24px' }}>How are you feeling today? I am here to listen and understand.</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%', maxWidth: '340px' }}>
                    {[
                      { icon: '💭', text: "I've been feeling low" },
                      { icon: '🎯', text: 'Help with my goals' },
                      { icon: '🧠', text: 'Explain something' },
                      { icon: '✍️', text: 'Help me write' },
                    ].map((s, i) => (
                      <button key={i} onClick={() => setInput(s.text)}
                        style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '12px', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', color: C.text, fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '16px' }}>{s.icon}</span>
                        <span>{s.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ padding: '16px' }}>
                  {messages.map((msg, i) => (
                    <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', animation: 'fadeIn 0.25s ease' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: msg.role === 'user' ? `linear-gradient(135deg, ${C.primary}, #ff6b9d)` : 'transparent', marginTop: '2px' }}>
                        {msg.role === 'user' ? <span style={{ fontWeight: '700', color: '#fff', fontSize: '11px' }}>{initial}</span> : <Logo size={28} radius={14} />}
                      </div>
                      <div style={{ maxWidth: '80%' }}>
                        <div style={{ padding: '10px 14px', lineHeight: 1.7, fontSize: '13px', color: C.text, borderRadius: '16px', borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px', borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px', background: msg.role === 'user' ? `linear-gradient(135deg, ${C.primary}, #5b3fd4)` : 'rgba(255,255,255,0.06)', border: msg.role === 'assistant' ? `1px solid ${C.border}` : 'none', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                          {msg.content}
                        </div>
                        {msg.role === 'assistant' && (
                          <div style={{ display: 'flex', gap: '2px', marginTop: '4px' }}>
                            <button onClick={() => navigator.clipboard.writeText(msg.content)}
                              style={{ background: 'none', border: 'none', color: C.muted, fontSize: '11px', cursor: 'pointer', padding: '2px 6px', borderRadius: '6px', fontFamily: 'inherit' }}>📋</button>
                            <button onClick={() => saveMemory(msg.content.slice(0, 150))}
                              style={{ background: 'none', border: 'none', color: C.accent, fontSize: '11px', cursor: 'pointer', padding: '2px 6px', borderRadius: '6px', fontFamily: 'inherit' }}>🧠</button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}><Logo size={28} radius={14} /></div>
                      <div style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: '16px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                        {[0, 1, 2].map(i => <div key={i} style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.primary, animation: `bounce 1.4s ease infinite ${i * 0.2}s` }} />)}
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Mobile Input */}
            <div style={{ padding: '8px 12px 12px', flexShrink: 0, background: C.bg, borderTop: `1px solid ${C.border}` }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', background: 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.1)`, borderRadius: '24px', padding: '8px 8px 8px 16px' }}>
                <textarea ref={textareaRef} value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                  placeholder="Message SoulSync..." rows={1}
                  style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '14px', color: C.text, resize: 'none', lineHeight: '1.5', maxHeight: '100px', overflowY: 'auto', paddingTop: '2px' }} />
                <button onClick={sendMessage} disabled={!input.trim() || loading}
                  style={{ width: '36px', height: '36px', borderRadius: '50%', background: input.trim() && !loading ? `linear-gradient(135deg, ${C.primary}, #5b3fd4)` : 'rgba(255,255,255,0.1)', border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', color: '#fff', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>↑</button>
              </div>
            </div>
          </>
        )}

        {/* Mobile Bottom Nav */}
        <div style={{ height: '60px', flexShrink: 0, borderTop: `1px solid ${C.border}`, background: C.sidebar, display: 'flex', alignItems: 'center', justifyContent: 'space-around', paddingBottom: '4px' }}>
  {MOBILE_NAV.map(item => {
    const isActive = activeNav === item.id || (item.id === 'mainchat' && activeNav === 'mainchat')
    return (
      <button key={item.id}
        onClick={() => {
          if (item.id === 'mainchat') { startNewChat(); return }
          setActiveNav(item.id)
        }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px', borderRadius: '10px' }}>
        <span style={{ fontSize: '20px' }}>{item.icon}</span>
        <span style={{ fontSize: '10px', color: isActive ? C.primary : C.muted, fontFamily: 'inherit', fontWeight: isActive ? '600' : '400' }}>{item.label}</span>
        {isActive && <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: C.primary }} />}
      </button>
    )
  })}
</div>

        <style>{`
          @keyframes bounce { 0%,60%,100%{transform:translateY(0);opacity:0.4} 30%{transform:translateY(-6px);opacity:1} }
          @keyframes fadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
          * { box-sizing: border-box; }
          ::-webkit-scrollbar{display:none}
          textarea::placeholder{color:#44445a} textarea{overflow-y:hidden}
        `}</style>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: C.bg, color: C.text, fontFamily: "'Inter', -apple-system, sans-serif", overflow: 'hidden', fontSize: '14px' }}>

      {/* SIDEBAR */}
      {sidebarOpen && (
        <div style={{ width: '220px', flexShrink: 0, background: C.sidebar, borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
          <div style={{ padding: '18px 14px 12px', borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <Logo size={34} radius={10} />
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', lineHeight: 1.2 }}>SoulSync<span style={{ color: C.primary }}>AI</span></div>
                <div style={{ fontSize: '10px', color: C.muted }}>Your soul, finally understood.</div>
              </div>
            </div>
          </div>

          <div style={{ padding: '10px 8px 4px' }}>
            {NAV.map(item => (
              <div key={item.id}
                onClick={() => { if (item.id === 'newchat') { startNewChat(); return } setActiveNav(item.id) }}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 10px', borderRadius: '8px', cursor: 'pointer', marginBottom: '2px', fontSize: '13px', color: activeNav === item.id ? C.text : C.muted, background: activeNav === item.id ? 'rgba(124,92,255,0.12)' : 'transparent', borderLeft: activeNav === item.id ? `2px solid ${C.primary}` : '2px solid transparent', transition: 'all 0.15s' }}>
                <span style={{ fontSize: '14px' }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
            {chatHistory.length > 0 && (
              <>
                <div style={{ fontSize: '10px', color: C.muted, textTransform: 'uppercase', letterSpacing: '1px', padding: '8px 10px 6px', fontWeight: '600' }}>Recent</div>
                {chatHistory.slice(0, 8).map(chat => (
                  <div key={chat.id} onClick={() => openChat(chat)}
                    style={{ padding: '8px 10px', borderRadius: '8px', cursor: 'pointer', marginBottom: '1px' }}
                    onMouseEnter={e => e.currentTarget.style.background = C.cardHover}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ fontSize: '12px', fontWeight: '500', color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{chat.title || 'Untitled'}</div>
                    <div style={{ fontSize: '10px', color: C.muted, marginTop: '2px' }}>{timeAgo(chat.created_at)}</div>
                  </div>
                ))}
              </>
            )}
          </div>

          <div style={{ padding: '10px 8px', borderTop: `1px solid ${C.border}` }}>
            <div onClick={() => setActiveNav('profile')}
              style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '8px 10px', borderRadius: '10px', cursor: 'pointer' }}
              onMouseEnter={e => e.currentTarget.style.background = C.cardHover}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <div style={{ width: '30px', height: '30px', borderRadius: '50%', flexShrink: 0, background: `linear-gradient(135deg, ${C.primary}, #ff6b9d)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700', color: '#fff' }}>{initial}</div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: '600' }}>{name}</div>
                <div style={{ fontSize: '10px', color: C.primary }}>✦ Free Plan</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MAIN */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        <div style={{ height: '50px', flexShrink: 0, borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: '10px' }}>
          <button onClick={() => setSidebarOpen(v => !v)}
            style={{ background: 'none', border: 'none', color: C.muted, fontSize: '16px', cursor: 'pointer', padding: '4px', borderRadius: '6px' }}>☰</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <Logo size={24} radius={6} />
            <span style={{ fontWeight: '600', fontSize: '14px' }}>SoulSync<span style={{ color: C.primary }}>AI</span></span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }} />
            <span style={{ fontSize: '12px', color: C.muted }}>Online</span>
          </div>
        </div>

        {!isMainChat ? renderScreen() : (
          <>
            <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
              {messages.length === 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 160px)', padding: '32px 20px', textAlign: 'center' }}>
                  <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,92,255,0.7), rgba(30,10,80,0.5))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', boxShadow: '0 0 60px rgba(124,92,255,0.35)' }}>
                    <Logo size={64} radius={32} />
                  </div>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>{greeting()}, {name} 😊</h2>
                  <p style={{ color: C.muted, fontSize: '14px', maxWidth: '400px', lineHeight: 1.7, marginBottom: '28px' }}>How are you feeling today? I am here to listen, understand, and grow with you.</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', maxWidth: '480px', width: '100%' }}>
                    {[
                      { icon: '💭', text: "I've been feeling low lately" },
                      { icon: '🎯', text: 'Help me with my goals' },
                      { icon: '🧠', text: 'Explain something to me' },
                      { icon: '✍️', text: 'Help me write something' },
                    ].map((s, i) => (
                      <button key={i} onClick={() => setInput(s.text)}
                        style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '13px 15px', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', color: C.text, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '9px', transition: 'all 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(124,92,255,0.5)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
                        <span style={{ fontSize: '17px' }}>{s.icon}</span>
                        <span>{s.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ maxWidth: '780px', margin: '0 auto', padding: '20px 16px' }}>
                  {messages.map((msg, i) => (
                    <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', animation: 'fadeIn 0.25s ease' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: msg.role === 'user' ? `linear-gradient(135deg, ${C.primary}, #ff6b9d)` : 'transparent', marginTop: '2px' }}>
                        {msg.role === 'user' ? <span style={{ fontWeight: '700', color: '#fff', fontSize: '13px' }}>{initial}</span> : <Logo size={32} radius={16} />}
                      </div>
                      <div style={{ maxWidth: '72%' }}>
                        <div style={{ fontSize: '11px', color: C.muted, marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '7px', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                          {msg.role === 'user' ? name : 'SoulSync AI'}
                          {msg.role === 'assistant' && <span style={{ fontSize: '10px', background: 'rgba(124,92,255,0.15)', color: C.primary, border: '1px solid rgba(124,92,255,0.2)', padding: '1px 7px', borderRadius: '20px' }}>✦ Soul AI</span>}
                        </div>
                        <div style={{ padding: '11px 15px', lineHeight: 1.75, fontSize: '13px', color: C.text, borderRadius: '16px', borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px', borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px', background: msg.role === 'user' ? `linear-gradient(135deg, ${C.primary}, #5b3fd4)` : 'rgba(255,255,255,0.05)', border: msg.role === 'assistant' ? `1px solid ${C.border}` : 'none', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                          {msg.content}
                        </div>
                        {msg.role === 'assistant' && (
                          <div style={{ display: 'flex', gap: '2px', marginTop: '6px' }}>
                            <button onClick={() => navigator.clipboard.writeText(msg.content)}
                              style={{ background: 'none', border: 'none', color: C.muted, fontSize: '12px', cursor: 'pointer', padding: '3px 7px', borderRadius: '6px', fontFamily: 'inherit' }}
                              onMouseEnter={e => e.currentTarget.style.background = C.card}
                              onMouseLeave={e => e.currentTarget.style.background = 'none'}>📋 Copy</button>
                            <button style={{ background: 'none', border: 'none', color: C.muted, fontSize: '12px', cursor: 'pointer', padding: '3px 7px', borderRadius: '6px', fontFamily: 'inherit' }}
                              onMouseEnter={e => e.currentTarget.style.background = C.card}
                              onMouseLeave={e => e.currentTarget.style.background = 'none'}>👍</button>
                            <button style={{ background: 'none', border: 'none', color: C.muted, fontSize: '12px', cursor: 'pointer', padding: '3px 7px', borderRadius: '6px', fontFamily: 'inherit' }}
                              onMouseEnter={e => e.currentTarget.style.background = C.card}
                              onMouseLeave={e => e.currentTarget.style.background = 'none'}>👎</button>
                            <button onClick={() => saveMemory(msg.content.slice(0, 150))}
                              style={{ background: 'none', border: 'none', color: C.accent, fontSize: '12px', cursor: 'pointer', padding: '3px 7px', borderRadius: '6px', fontFamily: 'inherit' }}
                              onMouseEnter={e => e.currentTarget.style.background = C.card}
                              onMouseLeave={e => e.currentTarget.style.background = 'none'}>🧠 Save</button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                        <Logo size={32} radius={16} />
                      </div>
                      <div style={{ padding: '13px 17px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${C.border}`, borderRadius: '16px', borderBottomLeftRadius: '4px', display: 'flex', gap: '5px', alignItems: 'center' }}>
                        {[0, 1, 2].map(i => (
                          <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.primary, animation: `bounce 1.4s ease infinite ${i * 0.2}s` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            <div style={{ padding: '10px 16px 16px', flexShrink: 0 }}>
              <div style={{ maxWidth: '780px', margin: '0 auto' }}>
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', overflow: 'hidden' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', padding: '11px 13px', gap: '9px' }}>
                    <textarea ref={textareaRef} value={input} onChange={e => setInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                      placeholder="Message SoulSyncAI..." rows={1}
                      style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '13px', color: C.text, resize: 'none', lineHeight: '1.6', maxHeight: '150px', overflowY: 'auto' }} />
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0 }}>
                      <button style={{ background: 'none', border: 'none', color: C.muted, fontSize: '15px', cursor: 'pointer', padding: '4px' }}>😊</button>
                      <button style={{ background: 'none', border: 'none', color: C.muted, fontSize: '15px', cursor: 'pointer', padding: '4px' }}>📎</button>
                      <button onClick={sendMessage} disabled={!input.trim() || loading}
                        style={{ width: '32px', height: '32px', borderRadius: '8px', background: input.trim() && !loading ? `linear-gradient(135deg, ${C.primary}, #5b3fd4)` : 'rgba(255,255,255,0.07)', border: 'none', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', color: '#fff', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>↑</button>
                    </div>
                  </div>
                </div>
                <p style={{ textAlign: 'center', fontSize: '10px', color: '#33334a', marginTop: '7px' }}>✦ SoulSyncAI can make mistakes. Please share important info carefully.</p>
              </div>
            </div>
          </>
        )}
      </div>


      {showMoodReminder && (
  <div style={{
    position: 'fixed',
    bottom: '90px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'linear-gradient(135deg, rgba(12,12,30,0.95), rgba(20,10,50,0.95))',
    border: '1px solid rgba(124,92,255,0.3)',
    borderRadius: '20px', padding: '20px 24px',
    boxShadow: '0 0 40px rgba(124,92,255,0.2), 0 20px 60px rgba(0,0,0,0.5)',
    backdropFilter: 'blur(20px)',
    zIndex: 99999,
    width: 'calc(100% - 48px)',
    maxWidth: '340px',
    animation: 'fadeUp 0.4s ease'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
      <div style={{ fontSize: '24px' }}>🫀</div>
      <button onClick={() => setShowMoodReminder(false)}
        style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', fontSize: '16px', cursor: 'pointer', padding: '0' }}>✕</button>
    </div>
    <div style={{ fontSize: '15px', fontWeight: '600', color: '#fff', marginBottom: '6px' }}>
      How are you feeling today?
    </div>
    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', lineHeight: 1.5 }}>
      You haven't logged your mood today. Take a moment to check in.
    </div>
    <div style={{ display: 'flex', gap: '8px' }}>
      <button
        onClick={() => { setShowMoodReminder(false); setActiveNav('mood') }}
        style={{
          flex: 1, padding: '10px',
          background: 'linear-gradient(135deg, #7C5CFF, #5b3fd4)',
          border: 'none', borderRadius: '10px',
          color: '#fff', fontSize: '13px', fontWeight: '600',
          cursor: 'pointer', fontFamily: 'inherit'
        }}>
        Log Mood ✨
      </button>
      <button
        onClick={() => setShowMoodReminder(false)}
        style={{
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '10px', color: 'rgba(255,255,255,0.4)',
          fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit'
        }}>
        Later
      </button>
    </div>
  </div>
)}

      {/* SOUL MEMORY PANEL */}
      <div style={{ width: '250px', flexShrink: 0, background: C.panel, borderLeft: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <div style={{ padding: '16px 14px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center' }}>
          <span style={{ marginRight: '8px' }}>✦</span>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Soul Memory</span>
        </div>

        <div style={{ padding: '10px 12px', borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', background: C.card, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '7px 10px' }}>
            <span style={{ color: C.muted, fontSize: '12px' }}>🔍</span>
            <input placeholder="Search memory..." style={{ background: 'none', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '12px', color: C.text, flex: 1 }} />
          </div>
        </div>

        <div style={{ margin: '12px', background: 'radial-gradient(circle, rgba(124,92,255,0.12), transparent)', border: '1px solid rgba(124,92,255,0.2)', borderRadius: '14px', padding: '16px 12px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', margin: '0 auto 10px', background: 'radial-gradient(circle, rgba(124,92,255,0.7), rgba(30,10,80,0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(124,92,255,0.3)' }}>
            <Logo size={48} radius={24} />
          </div>
          <p style={{ fontSize: '11px', color: C.muted, lineHeight: 1.6, margin: 0 }}>Every conversation,<br />every little detail,<br /><span style={{ color: C.text }}>saved in soul memory.</span></p>
          <p style={{ fontSize: '11px', color: C.accent, marginTop: '6px', fontStyle: 'italic' }}>You can be your authentic self.</p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '10px', color: C.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Key Memories</span>
            <button onClick={() => setActiveNav('memory')} style={{ background: 'none', border: 'none', color: C.primary, fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit' }}>View all</button>
          </div>

          {memories.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '16px 0', color: C.muted }}>
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>🌱</div>
              <div style={{ fontSize: '11px', lineHeight: 1.6 }}>Start chatting —<br />memories appear here.</div>
            </div>
          ) : memories.slice(0, 5).map((m, i) => (
            <div key={m.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', padding: '7px 0', borderBottom: `1px solid ${C.border}` }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.primary, marginTop: '5px', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', color: C.text, lineHeight: 1.5 }}>{m.memory_text.slice(0, 60)}{m.memory_text.length > 60 ? '...' : ''}</div>
                <div style={{ fontSize: '10px', color: C.muted, marginTop: '2px' }}>{timeAgo(m.created_at)}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '12px' }}>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '12px' }}>
            <div style={{ fontSize: '11px', color: C.muted, marginBottom: '4px' }}>Memory Strength</div>
            <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '7px' }}>
              {memories.length === 0 ? 'Just Starting 🌱' : memories.length < 5 ? 'Growing 🌿' : 'Strong '}
            </div>
            <div style={{ height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px' }}>
              <div style={{ height: '100%', width: `${Math.min(memories.length * 10, 100)}%`, background: `linear-gradient(90deg, ${C.primary}, ${C.accent})`, borderRadius: '2px', transition: 'width 0.5s ease' }} />
            </div>
            <div style={{ fontSize: '10px', color: C.muted, marginTop: '4px', textAlign: 'right' }}>{Math.min(memories.length * 10, 100)}%</div>
          </div>
        </div>
      </div>

      <style>{`
        * { box-sizing: border-box; }
        @keyframes bounce { 0%,60%,100%{transform:translateY(0);opacity:0.4} 30%{transform:translateY(-6px);opacity:1} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        ::-webkit-scrollbar{width:3px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:#2a2a3a;border-radius:2px}
        textarea::placeholder{color:#44445a} input::placeholder{color:#44445a} textarea{overflow-y:hidden}
      `}</style>
    </div>
  )
}