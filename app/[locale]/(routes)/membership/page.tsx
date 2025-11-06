import SectionHeader from '@/components/SectionHeader'
import m from '@/data/membership.json'

export default function Membership() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      <SectionHeader title="Membership" subtitle="Join the club and save on open play and lessons." />

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-white border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-semibold">Standard</h3>
          <ul className="mt-3 space-y-1 text-neutral-700">
            <li>Drop-in: <strong>${m.dropIn}</strong></li>
            <li>Monthly: <strong>${m.monthly}</strong></li>
            <li>Family Monthly: <strong>${m.familyMonthly}</strong></li>
            <li>Annual: <strong>${m.annual}</strong></li>
            <li>Family Annual: <strong>${m.familyAnnual}</strong></li>
            <li>{m.weekdayDaytimePass.label}: <strong>${m.weekdayDaytimePass.price}</strong></li>
          </ul>
        </div>
        <div className="bg-white border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-semibold">Youth & Senior</h3>
          <ul className="mt-3 space-y-1 text-neutral-700">
            <li>Youth Annual (≤18): <strong>${m.youthAnnual}</strong></li>
            <li>Senior Annual (65+): <strong>${m.seniorAnnual}</strong></li>
          </ul>
          <p className="mt-3 text-sm text-neutral-600">{m.note}</p>
        </div>
      </div>
    </main>
  )
}
