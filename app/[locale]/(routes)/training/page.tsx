import SectionHeader from '@/components/SectionHeader'
import programs from '@/data/programs.json'

export default function Training() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <SectionHeader title="Training Programs" subtitle="Private lessons, group sessions, and league coaching." />
      <div className="grid md:grid-cols-2 gap-6">
        {programs.programs.map((p) => (
          <div key={p.name} className="border rounded-card p-6 bg-white hover:shadow-card transition">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2">{p.price}</p>
            <p className="text-sm mt-1 text-neutral-600">Duration: {p.duration}</p>
            <p className="text-sm mt-1 text-neutral-600">Capacity: {p.capacity}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
