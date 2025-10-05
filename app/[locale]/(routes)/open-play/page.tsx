import SectionHeader from '@/components/SectionHeader'
import ScheduleTable from '@/components/ScheduleTable'

export default function OpenPlay() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <SectionHeader title="Open Play" subtitle="Drop in during open hours and play on quality tables." />
      <ScheduleTable />
      <p className="mt-6 text-neutral-700">Open play is included for Club Team Members. Non-Team Members may purchase day passes; see Membership for details.</p>
    </section>
  )
}
