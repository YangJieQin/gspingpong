'use client'
import Image from 'next/image'
import { Card, CardBody } from './ui/card'
import { useState } from 'react'

export default function CoachCard({
  coach
}: {
  coach: { name: string; role: string; photo?: string; bio: string }
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(true)} className="text-left w-full">
        <Card className="border hover:shadow-lg transition">
          <CardBody className="py-5">
            <div className="flex items-center gap-5">
              {/* BIGGER AVATAR */}
              <div className="relative h-28 w-28 md:h-32 md:w-32 rounded-full overflow-hidden bg-neutral-200 shrink-0 ring-1 ring-black/5">
                <Image
                  src={coach.photo || '/images/hero.jpg'}
                  alt={`${coach.name} headshot`}
                  fill
                  sizes="(min-width: 768px) 112px, 96px"
                  className="object-cover"
                  priority={false}
                />
              </div>

              <div>
                <div className="text-lg md:text-xl font-semibold">{coach.name}</div>
                <div className="text-sm text-neutral-600">{coach.role}</div>
                <div className="mt-2 text-xs text-primary/80">Tap to view full bio</div>
              </div>
            </div>
          </CardBody>
        </Card>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${coach.name} bio`}
        >
          <div className="bg-white rounded-card max-w-lg w-full p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-full overflow-hidden bg-neutral-200 shrink-0 ring-1 ring-black/5">
                  <Image
                    src={coach.photo || '/images/hero.jpg'}
                    alt={`${coach.name} headshot`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{coach.name}</h3>
                  <p className="text-sm text-neutral-600">{coach.role}</p>
                </div>
              </div>
              <button
                className="h-9 w-9 border rounded-btn"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className="mt-4 leading-relaxed">{coach.bio}</p>
          </div>
        </div>
      )}
    </>
  )
}
