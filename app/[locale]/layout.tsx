import { ReactNode } from 'react'
import { getDict, type Locale, locales, defaultLocale } from '@/lib/i18n'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import site from '@/data/site.json'

export const dynamicParams = false
export async function generateStaticParams() {
  return locales.map((l) => ({ locale: l }))
}

export default function LocaleLayout({
  children,
  params
}: { children: ReactNode, params: { locale: Locale } }) {
  const locale = locales.includes(params.locale) ? params.locale : defaultLocale
  const t = getDict(locale)
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader locale={locale} t={t} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} t={t} site={site} />
    </div>
  )
}
