import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { allowHit } from '@/lib/rate-limit'

const Schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10)
})

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '0.0.0.0'
  if (!allowHit(ip, 1)) {
    return NextResponse.json({ error: 'Too many requests. Try again in a minute.' }, { status: 429 })
  }

  let body: unknown
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const parsed = Schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues.map(i=>i.message).join(', ') }, { status: 400 })
  }

  // TODO: send email or store in DB. For now, log server-side.
  console.log('Contact message:', parsed.data)

  return NextResponse.json({ ok: true })
}
