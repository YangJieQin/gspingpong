import SectionHeader from '@/components/SectionHeader'
import PricingTable from '@/components/PricingTable'
import FAQAccordion from '@/components/FAQAccordion'

export default function Membership() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      <SectionHeader title="Membership Options" subtitle="Pick a plan and start playing." />
      <PricingTable />
      <div>
        <SectionHeader title="Policies" />
        <FAQAccordion />
      </div>
    </section>
  )
}
