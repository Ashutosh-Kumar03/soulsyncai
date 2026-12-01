export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { messages } = req.body

  try {
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',
          max_tokens: 1024,
          temperature: 0.8,
          messages
        })
      }
    )

    const text = await response.text()
    
    if (!text) {
      return res.status(500).json({ error: 'Empty response from Groq' })
    }

    let data
    try {
      data = JSON.parse(text)
    } catch (e) {
      return res.status(500).json({ error: 'Invalid JSON from Groq: ' + text.slice(0, 100) })
    }

    if (!response.ok) {
      return res.status(500).json({ error: data?.error?.message || 'Groq API error' })
    }

    const reply = data?.choices?.[0]?.message?.content
    if (!reply) {
      return res.status(500).json({ error: 'No reply in response' })
    }

    return res.status(200).json({ reply })

  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}