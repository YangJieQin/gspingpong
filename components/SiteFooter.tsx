import site from '@/data/site.json'
import schedule from '@/data/schedule.json'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n'

export default function SiteFooter({ locale, t }:{ locale: Locale; t:any; site: typeof site }) {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-semibold mb-3">{t.footer.hours}</h4>
          <ul className="text-sm space-y-1">
            {schedule.hours.map((h) => (
              <li key={h.day}>{h.day}: {h.open} – {h.close}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{t.footer.location}</h4>
          <p className="text-sm">{site.address}</p>
          <a
            className="text-sm underline underline-offset-4 mt-2 inline-block"
            href="https://maps.google.com/?q=1364%20Minnis%20Cir%2C%20Milpitas%2C%20CA%2095035"
            target="_blank" rel="noreferrer"
          >
            View on Google Maps
          </a>
        </div>
        <div>
          <h4 className="font-semibold mb-3">{t.footer.contact}</h4>
          <ul className="text-sm space-y-1">
            <li>{t.misc.phone}: <a className="underline" href={`tel:${site.phone}`}>{site.phone}</a></li>
            <li>{t.misc.email}: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Link className="underline" href={site.socials.instagram}>Instagram</Link></li>
            <li><Link className="underline" href={site.socials.facebook}>Facebook</Link></li>
            <li><Link className="underline" href={site.socials.xhs}>RED / 小红书</Link></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs py-4 border-t bg-neutral-50">
        © {new Date().getFullYear()} Golden State Ping Pong. {t.footer.rights}
      </div>
    </footer>
  )
}
