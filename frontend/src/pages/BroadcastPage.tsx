import React from 'react'
import { sendBroadcast } from '../lib/api'

export function BroadcastPage(): JSX.Element {
  const [content, setContent] = React.useState('')
  const [result, setResult] = React.useState<{ sent: number; failed: number; recipients: number } | null>(null)

  async function onSend(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return
    const res = await sendBroadcast(content)
    setResult({ sent: res.sent, failed: res.failed, recipients: res.recipients })
    setContent('')
  }

  return (
    <div>
      <h2>Broadcast</h2>
      <form onSubmit={onSend} style={{ display: 'grid', gap: 8, maxWidth: 640 }}>
        <textarea placeholder="Signal content (LONG/SHORT, TP1, TP2, SL, etc.)" rows={6} value={content} onChange={(e) => setContent(e.target.value)} />
        <button type="submit">Send Broadcast</button>
      </form>
      {result && (
        <p style={{ marginTop: 12 }}>
          Sent {result.sent}/{result.recipients} (failed: {result.failed})
        </p>
      )}
    </div>
  )
}
