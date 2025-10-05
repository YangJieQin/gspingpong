import SectionHeader from '@/components/SectionHeader'
import site from '@/data/site.json'
import { type Locale, getDict } from '@/lib/i18n'

export default function About({ params }:{ params: { locale: Locale }}) {
  getDict(params.locale) // ensure static param
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <SectionHeader title="About Golden State Ping Pong" />
      <div className="prose max-w-3xl">
        <p>
          Golden State Ping Pong is a community club in Milpitas offering open play, private and group coaching, and leagues.
          Our mission is to make table tennis accessible and fun for all ages and levels.
        </p>
        <p><strong>Location:</strong> {site.address}</p>
      </div>
    </section>
  )
}
