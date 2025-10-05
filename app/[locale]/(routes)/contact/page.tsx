'use client'
import { useState } from 'react'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import site from '@/data/site.json'
import SectionHeader from '@/components/SectionHeader'

const Form = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10)
})

export default function Contact() {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  const [error, setError] = useState<string>('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const parse = Form.safeParse(data)
    if (!parse.success) {
      setError(parse.error.errors.map(er=>er.message).join(', '))
      return
    }
    setStatus('loading')
    const res = await fetch('/api/contact', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(parse.data) })
    if (res.ok) setStatus('success')
    else {
      const j = await res.json().catch(()=>({error:'Unknown error'}))
      setError(j.error || 'Something went wrong'); setStatus('error')
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
      <div>
        <SectionHeader title="Contact Us" subtitle="Questions, bookings, and memberships." />
        <ul className="space-y-2">
          <li><strong>Phone: </strong><a className="underline" href={`tel:${site.phone}`}>{site.phone}</a></li>
          <li><strong>Email: </strong><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><strong>Address: </strong>{site.address}</li>
        </ul>
      </div>
      <form className="bg-white border rounded-card p-6 space-y-4" onSubmit={onSubmit} noValidate>
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input name="name" className="w-full border rounded-input h-11 px-3" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input name="email" type="email" className="w-full border rounded-input h-11 px-3" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Message</label>
          <textarea name="message" className="w-full border rounded-input h-32 p-3" required />
        </div>
        <Button type="submit" disabled={status==='loading'}>{status==='loading' ? 'Sending…' : 'Send'}</Button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {status==='success' && <p className="text-green-700 text-sm">Thanks! We’ll get back to you soon.</p>}
      </form>
    </section>
  )
}
