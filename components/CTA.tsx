import { Button } from './ui/button'
import Link from 'next/link'

export default function CTA({ title, ctaText, href }:{ title: string; ctaText: string; href: string }) {
  return (
    <section aria-label="Call to action" className="my-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-primary text-white rounded-container px-6 py-8 md:flex md:items-center md:justify-between">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <Link href={href} className="mt-4 md:mt-0 inline-block">
            <Button variant="secondary">{ctaText}</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
