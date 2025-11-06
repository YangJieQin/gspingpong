import p from '@/data/policies.json'
export default function Policies() {
  const Section = ({title, items}:{title:string; items:string[]}) => (
    <section className="bg-white border rounded-card p-6 shadow-card">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-3 list-disc ml-6 space-y-1 text-neutral-800">
        {items.map((t,i)=><li key={i}>{t}</li>)}
      </ul>
    </section>
  )
  return (
    <main className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <Section title="Payment" items={p.payment}/>
      <Section title="Refund" items={p.refund}/>
      <Section title="Cancellation" items={p.cancellation}/>
      <Section title="Make-up" items={p.makeup}/>
      <Section title="Training Policy" items={p.training}/>
      <p className="text-sm text-neutral-600">{p.note}</p>
    </main>
  )
}
