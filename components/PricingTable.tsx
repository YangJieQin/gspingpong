'use client'
import membership from '@/data/membership.json'
import { useState } from 'react'
import { Card, CardBody, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

export default function PricingTable() {
  const [billing, setBilling] = useState<'monthly'|'yearly'>('yearly')

  return (
    <div>
      <div className="flex items-center justify-center gap-2 mb-6" role="group" aria-label="Billing toggle">
        <button
          className={`px-4 py-2 rounded-btn border ${billing==='monthly'?'bg-secondary text-white':''}`}
          onClick={()=>setBilling('monthly')}
        >Monthly</button>
        <button
          className={`px-4 py-2 rounded-btn border ${billing==='yearly'?'bg-secondary text-white':''}`}
          onClick={()=>setBilling('yearly')}
        >Yearly</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {membership.tiers.map((t) => {
          const price = billing === 'monthly' ? (t.monthly ?? null) : t.yearly
          const priceLabel = billing === 'monthly' ? (t.monthly ? `$${t.monthly}/mo` : '—') : `$${t.yearly}/yr`
          return (
            <Card key={t.name} className="border">
              <CardHeader>
                <CardTitle>{t.name}</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="text-3xl font-bold">{priceLabel}</p>
                <ul className="mt-4 space-y-2">
                  {t.benefits.map((b)=> <li key={b}>• {b}</li>)}
                </ul>
                <Button className="mt-6 w-full">Join</Button>
              </CardBody>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
