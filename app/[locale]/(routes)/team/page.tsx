import SectionHeader from '@/components/SectionHeader'
import coaches from '@/data/coaches.json'
import CoachCard from '@/components/CoachCard'

export default function Team() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <SectionHeader title="Our Coaches" subtitle="Tap a coach to view a larger bio." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 xl:gap-12">
        {coaches.coaches.map((c) => (
          <CoachCard key={c.name} coach={c} />
        ))}
      </div>
    </section>
  )
}
