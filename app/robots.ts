import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/admin/'],
    },
  sitemap: 'https://davi-campos.com/sitemap.xml',
  host: 'https://davi-campos.com',
  }
}