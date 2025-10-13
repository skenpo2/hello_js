import React from 'react'
import { addNumber, listNumbers, removeNumber, type NumberItem } from '../lib/api'

export function NumbersPage(): JSX.Element {
  const [numbers, setNumbers] = React.useState<NumberItem[]>([])
  const [phone, setPhone] = React.useState('')
  const [name, setName] = React.useState('')
  const [loading, setLoading] = React.useState(false)

  const fetchList = React.useCallback(async () => {
    setLoading(true)
    try {
      const data = await listNumbers()
      setNumbers(data)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    void fetchList()
  }, [fetchList])

  async function onAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!phone.trim()) return
    const saved = await addNumber(phone, name || undefined)
    setNumbers((prev) => [...prev.filter((n) => n.phone !== saved.phone), saved])
    setPhone('')
    setName('')
  }

  async function onRemove(p: string) {
    await removeNumber(p)
    setNumbers((prev) => prev.filter((n) => n.phone !== p))
  }

  return (
    <div>
      <h2>Numbers</h2>
      <form onSubmit={onAdd} style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
        <input placeholder="Phone (+234...)" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input placeholder="Name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      {loading ? (
        <div>Loading...</div>
      ) : numbers.length === 0 ? (
        <div>No numbers yet</div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #eee', padding: 8 }}>Phone</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #eee', padding: 8 }}>Name</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #eee', padding: 8 }}></th>
            </tr>
          </thead>
          <tbody>
            {numbers.map((n) => (
              <tr key={n.phone}>
                <td style={{ padding: 8 }}>{n.phone}</td>
                <td style={{ padding: 8 }}>{n.name || '-'}</td>
                <td style={{ padding: 8 }}>
                  <button onClick={() => onRemove(n.phone)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
