import policies from '@/data/policies.json'
import { AccordionItem } from './ui/accordion'

export default function FAQAccordion() {
  const groups = [policies.payment, policies.refund, policies.cancellation, policies.makeup]
  return (
    <div className="border rounded-card divide-y">
      {groups.map((g) => (
        <AccordionItem key={g.title} title={g.title}>
          <ul className="list-disc ml-6 space-y-1">
            {g.items.map((i:string)=> <li key={i}>{i}</li>)}
          </ul>
        </AccordionItem>
      ))}
    </div>
  )
}
