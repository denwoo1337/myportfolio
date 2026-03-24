export type ContactProvider = 'resend' | 'formspree'
export type DesignStyle = 'modern' | 'classic' | 'bold'

export interface SiteConfig {
  business: {
    name: string
    tagline: string
    phone: string
    email: string
    address: {
      street: string
      city: string
      zip: string
      country: string
    }
    googleMapsUrl: string
    openingHours: string[]
  }
  services: Array<{
    title: string
    description: string
    icon: string
    price?: string
  }>
  gallery: Array<{
    src: string
    alt: string
  }>
  about: {
    headline: string
    subheadline: string
    bio: string
    profileImageSrc?: string
    highlights: Array<{
      label: string
      icon: string
    }>
  }
  portfolio: Array<{
    title: string
    description: string
    liveUrl: string
    thumbnailSrc?: string
    tags: string[]
    featured?: boolean
  }>
  social: {
    whatsapp: string
    whatsappMessage?: string
    instagram?: string
    linkedin?: string
  }
  design: {
    primaryColor: string
    accentColor: string
    font: 'Inter' | 'Poppins' | 'Raleway'
    style: DesignStyle
  }
  contact: {
    provider: ContactProvider
    resendApiKey?: string
    formspreeId?: string
    recipientEmail: string
  }
  seo: {
    keywords: string[]
    businessCategory: string
    googleVerification?: string
  }
  legal: {
    companyType: string
    vatId?: string
    registrationNumber?: string
    registrationCourt?: string
    responsiblePerson: string
    privacyEmail: string
  }
}

export const siteConfig: SiteConfig = {
  business: {
    name: 'Dein Name | Digital Studio',
    tagline: 'Webseiten, die verkaufen. Marketing, das wirkt.',
    phone: '+49 151 00000000',
    email: 'hallo@deinname.de',
    address: {
      street: 'Musterstraße 1',
      city: 'München',
      zip: '80331',
      country: 'DE',
    },
    googleMapsUrl: '',
    openingHours: [],
  },
  services: [
    {
      title: 'Web Design',
      description: 'Individuelle, conversion-optimierte Websites — kein Template, sondern maßgeschneidertes Design, das Besucher zu Kunden macht.',
      icon: 'Palette',
    },
    {
      title: 'Webseiten-Erstellung',
      description: 'Von der Domain bis zum Launch: technisch saubere Umsetzung mit modernem Stack (Next.js, React) — schnell, sicher, skalierbar.',
      icon: 'Code2',
    },
    {
      title: 'SEO',
      description: 'Nachhaltige Sichtbarkeit bei Google durch technisches SEO, Content-Strategie und lokale Optimierung. Kein schwarzer Kanal — echte Ergebnisse.',
      icon: 'TrendingUp',
    },
    {
      title: 'Digitales Marketing',
      description: 'Strategische Kampagnen auf den richtigen Kanälen — von Google Ads bis Social Media. Messbar, zielgerichtet, profitabel.',
      icon: 'Megaphone',
    },
    {
      title: 'UI / UX Design',
      description: 'Nutzerführung, die sich intuitiv anfühlt. Prototypen und Wireframes, die Probleme lösen, bevor sie entstehen.',
      icon: 'MousePointerClick',
    },
  ],
  gallery: [],
  about: {
    headline: 'Ich baue digitale Erlebnisse, die konvertieren.',
    subheadline: 'Nicht generisch. Nicht billig. Einfach wirkungsvoll.',
    bio: 'Ich bin Freelancer für Web Design, Entwicklung und digitales Marketing. Mein Fokus liegt auf Projekten, die nicht nur gut aussehen, sondern messbare Ergebnisse liefern — mehr Anfragen, mehr Kunden, mehr Umsatz. Kein Agentur-Overhead. Direkte Kommunikation. Ehrliche Beratung.',
    profileImageSrc: undefined,
    highlights: [
      { label: '5+ Jahre Erfahrung', icon: 'Award' },
      { label: 'Projekte in 8 Branchen', icon: 'LayoutGrid' },
      { label: '100% Remote & Flexibel', icon: 'Globe' },
      { label: 'Direkte Kommunikation', icon: 'MessageSquare' },
    ],
  },
  portfolio: [
    {
      title: 'Projekt Eins',
      description: 'Beschreibung des Projekts — was wurde gemacht, welches Problem wurde gelöst.',
      liveUrl: 'https://example.com',
      thumbnailSrc: undefined,
      tags: ['Web Design', 'Next.js', 'SEO'],
      featured: true,
    },
    {
      title: 'Projekt Zwei',
      description: 'Lokale Dienstleister-Website mit Fokus auf Lead-Generierung und lokalem SEO.',
      liveUrl: 'https://example.com',
      thumbnailSrc: undefined,
      tags: ['Web Design', 'SEO'],
    },
    {
      title: 'Projekt Drei',
      description: 'E-Commerce-Relaunch mit verbesserter Conversion-Rate und mobilem Erlebnis.',
      liveUrl: 'https://example.com',
      thumbnailSrc: undefined,
      tags: ['UI/UX', 'Shopify'],
    },
  ],
  social: {
    whatsapp: '4915100000000',
    whatsappMessage: 'Hallo, ich interessiere mich für eine Zusammenarbeit.',
    instagram: undefined,
    linkedin: undefined,
  },
  design: {
    primaryColor: '#f5c518',
    accentColor: '#e8b84b',
    font: 'Raleway',
    style: 'bold',
  },
  contact: {
    provider: 'formspree',
    recipientEmail: 'hallo@deinname.de',
  },
  seo: {
    keywords: [
      'Web Design Freelancer',
      'Website erstellen lassen',
      'SEO Freelancer Deutschland',
      'Digitales Marketing Freelancer',
      'UI UX Designer',
      'Next.js Entwickler',
      'Conversion Optimierung',
    ],
    businessCategory: 'ProfessionalService',
  },
  legal: {
    companyType: 'Einzelunternehmen',
    responsiblePerson: 'Dein Name',
    privacyEmail: 'datenschutz@deinname.de',
  },
}
