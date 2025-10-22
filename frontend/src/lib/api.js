// Point to the Node gateway (not the Python service directly)
export const API_BASE = localStorage.getItem('api-base') || 'http://localhost:4000'

export async function predictStress(text) {
  const res = await fetch(`${API_BASE}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export async function trainModel() {
  const res = await fetch(`${API_BASE}/api/train`, { method: 'POST' })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
