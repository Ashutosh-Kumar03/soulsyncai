import webpush from 'web-push'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)

webpush.setVapidDetails(
  process.env.VAPID_EMAIL,
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
)

export default async function handler(req, res) {
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { data: subscriptions } = await supabase
    .from('push_subscriptions')
    .select('*')

  if (!subscriptions || subscriptions.length === 0) {
    return res.status(200).json({ sent: 0 })
  }

  let sent = 0
  for (const row of subscriptions) {
    try {
      await webpush.sendNotification(
        row.subscription,
        JSON.stringify({
          title: 'SoulSync AI 😊',
          body: 'How are you feeling today? Take a moment to check in.',
          url: '/'
        })
      )
      sent++
    } catch (err) {
      await supabase.from('push_subscriptions').delete().eq('id', row.id)
    }
  }

  return res.status(200).json({ sent })
}