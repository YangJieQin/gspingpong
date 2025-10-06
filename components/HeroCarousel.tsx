'use client'
import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

type Slide = { src: string; alt: string }
export default function HeroCarousel({
  slides,
  intervalMs = 4500,
  className
}: { slides: Slide[]; intervalMs?: number; className?: string }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const length = slides.length
  const reduceMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  )
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (reduceMotion || paused || length <= 1) return
    timer.current && clearInterval(timer.current)
    timer.current = setInterval(() => setIndex(i => (i + 1) % length), intervalMs)
    return () => { if (timer.current) clearInterval(timer.current) }
  }, [intervalMs, length, paused, reduceMotion])

  function prev() { setIndex(i => (i - 1 + length) % length) }
  function next() { setIndex(i => (i + 1) % length) }

  return (
    <div
      className={cn(
        // container stretches to fill the hero column height
        'relative w-full h-full rounded-container overflow-hidden shadow-card',
        className
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        >
          <Image
            src={slides[index].src}
            alt={slides[index].alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between p-2">
        <button
          aria-label="Previous slide"
          className="pointer-events-auto h-10 w-10 rounded-btn bg-white/90 hover:bg-white focus-visible:outline-2 focus-visible:outline-secondary grid place-items-center"
          onClick={prev}
        >
          ‹
        </button>
        <button
          aria-label="Next slide"
          className="pointer-events-auto h-10 w-10 rounded-btn bg-white/90 hover:bg-white focus-visible:outline-2 focus-visible:outline-secondary grid place-items-center"
          onClick={next}
        >
          ›
        </button>
      </div>

      {/* Dots */}
      {length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                'h-2.5 w-2.5 rounded-full border border-white/70',
                i === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70'
              )}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
