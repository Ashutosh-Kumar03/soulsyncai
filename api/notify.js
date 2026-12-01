import webpush from 'web-push'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    webpush.setVapidDetails(
      process.env.VAPID_EMAIL,
      process.env.VAPID_PUBLIC_KEY,
      process.env.VAPID_PRIVATE_KEY
    )

    const { subscription } = req.body

    if (!subscription) {
      return res.status(400).json({ error: 'No subscription provided' })
    }

    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'SoulSync AI 😊',
        body: 'How are you feeling today? Take a moment to check in.',
        url: '/'
      })
    )

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('Push error:', err)
    return res.status(500).json({ error: err.message })
  }
}