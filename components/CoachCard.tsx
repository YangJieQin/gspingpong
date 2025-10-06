'use client'
import Image from 'next/image'
import { Card, CardBody } from './ui/card'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type Coach = {
  name: string
  role: string
  photo?: string
  blurb?: string
  bio: string
}

function renderBio(bio: string) {
  const blocks = bio.split(/\n{2,}/)
  return (
    <div className="space-y-5 text-[17px] md:text-lg leading-8">
      {blocks.map((block, i) => {
        const lines = block.split('\n').map(l => l.trim()).filter(Boolean)
        const isList = lines.every(l => l.startsWith('- '))
        if (isList) {
          return (
            <ul key={i} className="list-disc ml-6 space-y-2">
              {lines.map((l, idx) => <li key={idx}>{l.replace(/^- /, '')}</li>)}
            </ul>
          )
        }
        return <p key={i}>{lines.join(' ')}</p>
      })}
    </div>
  )
}

export default function CoachCard({ coach }: { coach: Coach }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Grid card (still shows blurb) */}
      <button
        onClick={() => setOpen(true)}
        className="text-left w-full group focus-visible:outline-none"
        aria-label={`Open bio for ${coach.name}`}
      >
        <Card className="border bg-white hover:shadow-lg transition">
          <CardBody className="p-7">
            <div className="flex flex-col items-center text-center">
              <div className={cn(
                'relative rounded-full overflow-hidden bg-neutral-200 ring-2 ring-primary/10',
                'h-[240px] w-[240px] md:h-[280px] md:w-[280px] lg:h-[320px] lg:w-[320px]'
              )}>
                <Image
                  src={coach.photo || '/images/hero.jpg'}
                  alt={`${coach.name} headshot`}
                  fill
                  sizes="(min-width:1024px) 320px, (min-width:768px) 280px, 240px"
                  className="object-cover"
                />
              </div>

              <h3 className="mt-6 text-3xl md:text-4xl font-extrabold tracking-tight">
                {coach.name}
              </h3>
              <p className="mt-1 text-lg md:text-xl text-neutral-600 font-medium">
                {coach.role}
              </p>

              {/* blurb stays ONLY on the card */}
              {coach.blurb && (
                <p className="mt-4 text-neutral-700 text-base md:text-lg">{coach.blurb}</p>
              )}

              <span className="mt-4 inline-block text-primary text-sm font-medium">
                Tap to view full profile →
              </span>
            </div>
          </CardBody>
        </Card>
      </button>

      {/* Modal profile (NO blurb here) */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="mx-auto my-6 w-[min(100%,_1100px)] bg-white rounded-none md:rounded-card shadow-xl">
            <div className="flex justify-end p-3">
              <button className="h-10 w-10 border rounded-btn" onClick={()=>setOpen(false)} aria-label="Close">✕</button>
            </div>
            <div className="px-6 pb-8 md:px-10 md:pb-12">
              <div className="grid gap-8 md:grid-cols-[360px_1fr] md:items-start">
                <div className="flex md:block justify-center">
                  <div className="relative h-[280px] w-[280px] md:h-[320px] md:w-[320px] lg:h-[360px] lg:w-[360px] rounded-full overflow-hidden bg-neutral-200 ring-4 ring-primary/10">
                    <Image
                      src={coach.photo || '/images/hero.jpg'}
                      alt={`${coach.name} headshot large`}
                      fill
                      sizes="(min-width:1280px) 360px, (min-width:768px) 320px, 280px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>

                <div>
                  <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{coach.name}</h1>
                  <p className="mt-2 text-xl md:text-2xl text-neutral-600 font-semibold">{coach.role}</p>

                  {/* Only the long bio below */}
                  <div className="mt-6">
                    {renderBio(coach.bio)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
