export default function SectionHeader({ title, subtitle }:{ title: string; subtitle?: string }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-8">
      <h2 className="text-3xl md:text-4xl font-semibold">{title}</h2>
      {subtitle && <p className="text-neutral-700 mt-3">{subtitle}</p>}
    </div>
  )
}
