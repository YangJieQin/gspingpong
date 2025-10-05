// Simple in-memory IP limiter (1/minute/IP).
// Production: consider KV/Upstash/Redis.
const hits = new Map<string, { count: number; ts: number }>()

export function allowHit(ip: string, limitPerMin = 1) {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || now - entry.ts > 60_000) {
    hits.set(ip, { count: 1, ts: now })
    return true
  }
  if (entry.count < limitPerMin) {
    entry.count += 1
    return true
  }
  return false
}
