import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { SITE_URL } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages = ['', '/work', '/services', '/process', '/about', '/contact'].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.8,
  }))
  const work = projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.6 }))
  return [...pages, ...work]
}
