import type { SiteConfig } from './config'
import type { Metadata } from 'next'

export function generateLocalBusinessSchema(config: SiteConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Person', 'ProfessionalService'],
    name: config.business.name,
    description: config.business.tagline,
    telephone: config.business.phone,
    email: config.business.email,
    url: '',
  }
}

export function generatePageMetadata(
  config: SiteConfig,
  pageName: string
): Metadata {
  const title = `${config.business.name} | ${pageName}`
  const description = `${config.business.tagline} — ${config.seo.keywords.slice(0, 3).join(', ')}.`

  return {
    title,
    description,
    keywords: config.seo.keywords,
    openGraph: {
      title,
      description,
      locale: 'de_DE',
      type: 'website',
    },
    ...(config.seo.googleVerification && {
      verification: { google: config.seo.googleVerification },
    }),
  }
}
