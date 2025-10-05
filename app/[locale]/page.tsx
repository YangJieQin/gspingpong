import Image from 'next/image'
import SectionHeader from '@/components/SectionHeader'
import ScheduleTable from '@/components/ScheduleTable'
import CTA from '@/components/CTA'
import programs from '@/data/programs.json'
import site from '@/data/site.json'
import { getDict, type Locale } from '@/lib/i18n'
import Link from 'next/link'

export default function Home({ params }:{ params: { locale: Locale }}) {
  const t = getDict(params.locale)
  return (
    <>
      {/* Hero with split background */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary to-secondary" aria-hidden />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{t.hero.title}</h1>
            <p className="mt-4 text-lg opacity-90">{t.hero.subtitle}</p>
            <div className="mt-6 flex gap-3">
              <Link href={`/${params.locale}/training`} className="inline-block bg-white text-primary rounded-btn px-5 h-12 leading-[48px] font-medium focus-visible:outline-primary">{t.hero.ctaPrimary}</Link>
              <Link href={`/${params.locale}/membership`} className="inline-block border border-white text-white rounded-btn px-5 h-12 leading-[48px] font-medium">{t.hero.ctaSecondary}</Link>
            </div>
          </div>
          <div className="relative rounded-container overflow-hidden shadow-card">
            <Image src="/images/hero.jpg" alt="Players training at Golden State Ping Pong" width={960} height={640} priority />
          </div>
        </div>
      </section>

      {/* Programs grid */}
      <section className="my-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader title="Programs" subtitle="Open play, coaching, and leagues for all levels." />
          <div className="grid md:grid-cols-3 gap-6">
            {programs.programs.slice(0,3).map((p)=>(
              <div key={p.name} className="border rounded-card p-6 bg-white hover:shadow-card transition">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-neutral-700">{p.price}</p>
                <p className="mt-1 text-sm text-neutral-600">Duration: {p.duration}; Capacity: {p.capacity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="my-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader title="Club Hours" subtitle="Visit during open play or book a lesson." />
          <ScheduleTable />
        </div>
      </section>

      {/* Map */}
      <section className="my-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <SectionHeader title="Visit Us" subtitle={site.address} />
            <ul className="space-y-2">
              <li><strong>{t.misc.address}:</strong> {site.address}</li>
              <li><strong>{t.misc.phone}:</strong> <a className="underline" href={`tel:${site.phone}`}>{site.phone}</a></li>
              <li><strong>{t.misc.email}:</strong> <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
          <div className="rounded-container overflow-hidden shadow-card">
            <iframe
              title={t.misc.mapTitle}
              aria-label={t.misc.mapTitle}
              src="https://www.google.com/maps?q=1364+Minnis+Cir,+Milpitas,+CA+95035&output=embed"
              width="100%" height="360" loading="lazy"
            />
          </div>
        </div>
      </section>

      <CTA title="Ready to play?" ctaText="Contact us" href={`/${params.locale}/contact`} />
    </>
  )
}
