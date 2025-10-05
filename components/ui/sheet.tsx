'use client'
import { ReactNode, useEffect } from 'react'
export function Sheet({
  open, onOpenChange, children
}: { open: boolean; onOpenChange: (o:boolean)=>void; children: ReactNode }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 transition ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden onClick={()=>onOpenChange(false)}
      />
      <aside
        role="dialog" aria-modal="true"
        className={`fixed right-0 top-0 h-full w-80 bg-white shadow-xl p-6 transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {children}
      </aside>
    </>
  )
}
