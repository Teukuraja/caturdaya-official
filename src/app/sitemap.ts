import type { MetadataRoute } from 'next'

const ROUTES = ['/', '/about', '/services', '/projects', '/partners', '/contact', '/downloads'] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/+$/, '')
  const lastModified = new Date()

  return ROUTES.map((route) => ({
    url: `${baseUrl}${route === '/' ? '' : route}`,
    lastModified,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }))
}
