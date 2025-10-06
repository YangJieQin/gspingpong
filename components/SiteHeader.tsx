'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useMemo } from 'react'
import { Sheet } from './ui/sheet'
import { Button } from './ui/button'
import type { Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export default function SiteHeader({ locale, t }: { locale: Locale; t: any }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const links = useMemo(() => ([
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/training`, label: t.nav.training },
    { href: `/${locale}/open-play`, label: t.nav.openPlay },
    { href: `/${locale}/team`, label: t.nav.team },
    { href: `/${locale}/membership`, label: t.nav.membership },
    { href: `/${locale}/contact`, label: t.nav.contact }
  ]), [locale, t])

  const otherLocale = locale === 'en' ? 'zh' : 'en'

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <Image src="/images/logo.jpg" alt="Golden State Ping Pong" width={36} height={36} />
          <span className="font-semibold tracking-wide">Golden State Ping Pong</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={cn('text-sm hover:text-primary transition', pathname === l.href && 'text-primary font-medium')}
            >
              {l.label}
            </Link>
          ))}
          <Link href={`/${otherLocale}`} className="text-sm underline underline-offset-4">
            {t.misc.language}
          </Link>
          <Link href={`/${locale}/contact`}>
            <Button size="sm" className="ml-2">{t.misc.bookNow}</Button>
          </Link>
        </nav>

        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-btn border"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">Menu</span>
            <button className="h-8 w-8 border rounded-btn" onClick={()=>setOpen(false)} aria-label="Close">✕</button>
          </div>
          {links.map(l => (
            <Link key={l.href} href={l.href} className="py-2 text-base" onClick={()=>setOpen(false)}>{l.label}</Link>
          ))}
          <Link href={`/${otherLocale}`} className="py-2" onClick={()=>setOpen(false)}>
            {t.misc.language}
          </Link>
          <Link href={`/${locale}/contact`} onClick={()=>setOpen(false)}>
            <Button className="w-full">{t.misc.bookNow}</Button>
          </Link>
        </div>
      </Sheet>
    </header>
  )
}
