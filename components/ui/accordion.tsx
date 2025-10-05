'use client'
import { useState, ReactNode } from 'react'

export function AccordionItem({
  title, children
}: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b">
      <button
        className="w-full text-left py-4 font-medium flex items-center justify-between"
        onClick={() => setOpen(o => !o)} aria-expanded={open}
      >
        <span>{title}</span>
        <span aria-hidden>{open ? '–' : '+'}</span>
      </button>
      {open && <div className="pb-4 text-neutral-700">{children}</div>}
    </div>
  )
}
