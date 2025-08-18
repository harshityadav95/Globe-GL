const mem = new Map<string, any>()

export async function fetchJson(url: string, ttlMs = 5 * 60 * 1000): Promise<any> {
  const now = Date.now()
  const hit = mem.get(url)
  if (hit && (now - hit.t) < ttlMs) return hit.v
  const res = await fetch(url)
  if (!res.ok) throw new Error('Fetch failed: ' + res.status)
  const json = await res.json()
  mem.set(url, { v: json, t: now })
  try {
    localStorage.setItem('dc:' + url, JSON.stringify({ v: json, t: now }))
  } catch {}
  return json
}
