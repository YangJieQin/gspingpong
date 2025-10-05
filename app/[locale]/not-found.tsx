import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-neutral-700">Try going back to the homepage.</p>
      <Link className="inline-block mt-6 underline underline-offset-4" href="/">Back home</Link>
    </div>
  )
}
