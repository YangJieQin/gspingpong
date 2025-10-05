import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.goldenstatett.com'
  const locales = ['en','zh']
  const routes = ['','/about','/training','/open-play','/team','/membership','/contact']
  const urls = locales.flatMap((l)=> routes.map((r)=> ({
    url: `${base}/${l}${r}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: r===''?1:0.7
  })))
  return urls
}
