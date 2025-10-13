import axios from 'axios'
import { z } from 'zod'

const API_BASE = import.meta.env.VITE_API_BASE || '/api'

export const NumberSchema = z.object({ phone: z.string(), name: z.string().optional(), active: z.boolean().optional() })
export type NumberItem = z.infer<typeof NumberSchema>

export async function listNumbers(): Promise<NumberItem[]> {
  const res = await axios.get(`${API_BASE}/numbers`)
  return z.array(NumberSchema).parse(res.data)
}

export async function addNumber(phone: string, name?: string): Promise<NumberItem> {
  const res = await axios.post(`${API_BASE}/numbers`, { phone, name })
  return NumberSchema.parse(res.data)
}

export async function removeNumber(phone: string): Promise<void> {
  await axios.delete(`${API_BASE}/numbers/${encodeURIComponent(phone)}`)
}

export async function sendBroadcast(content: string): Promise<{ id: string; sent: number; failed: number; recipients: number }> {
  const res = await axios.post(`${API_BASE}/broadcasts`, { content })
  return res.data
}
