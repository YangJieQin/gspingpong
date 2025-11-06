import c from '@/data/camp.json'
import SectionHeader from '@/components/SectionHeader'

export default function Camp() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      <SectionHeader title={`${c.year} Summer Camp`} subtitle="Weekly camps with full-day and half-day options." />
      <section className="grid md:grid-cols-3 gap-6">
        {c.options.map((o)=>(
          <div key={o.name} className="bg-white border rounded-card p-6 shadow-card">
            <h3 className="text-lg font-semibold">{o.name}</h3>
            <p className="text-neutral-700">{o.time}</p>
            <p className="mt-2 text-primary font-semibold text-xl">${o.pricePerWeek}/week</p>
          </div>
        ))}
      </section>

      <section className="bg-white border rounded-card p-6 shadow-card">
        <h3 className="text-lg font-semibold">Drop-in</h3>
        <ul className="mt-2 grid sm:grid-cols-3 gap-3 text-neutral-800">
          {c.dropIn.map((d)=>(
            <li key={d.name} className="border rounded-btn p-3">
              <div className="font-medium">{d.name}</div>
              <div>${d.pricePerDay}/day</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-semibold">Fees</h3>
          <ul className="mt-2 list-disc ml-6 space-y-1 text-neutral-800">
            {c.fees.map((t,i)=><li key={i}>{t}</li>)}
          </ul>
        </div>
        <div className="bg-white border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-semibold">Promotions</h3>
          <ul className="mt-2 list-disc ml-6 space-y-1 text-neutral-800">
            {c.promo.map((t,i)=><li key={i}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-white border rounded-card p-6 shadow-card">
        <h3 className="text-lg font-semibold">Weeks</h3>
        <div className="mt-2 grid sm:grid-cols-2 md:grid-cols-3 gap-2">
          {c.weeks.map((w,i)=>(
            <div key={i} className="border rounded-btn px-3 py-2 bg-neutral-50">{w}</div>
          ))}
        </div>
      </section>
    </main>
  )
}
