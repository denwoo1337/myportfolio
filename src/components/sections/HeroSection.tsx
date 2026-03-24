'use client'

import { siteConfig } from '@/lib/config'

const MARQUEE_ITEMS = [
  'Web Design',
  'SEO',
  'Digitales Marketing',
  'UI / UX Design',
  'Next.js',
  'Conversion',
  'Branding',
  'Performance',
]

export function HeroSection() {
  const { whatsapp, whatsappMessage } = siteConfig.social
  const waUrl = `https://wa.me/${whatsapp}${whatsappMessage ? `?text=${encodeURIComponent(whatsappMessage)}` : ''}`

  const parts = siteConfig.business.name.includes('|')
    ? siteConfig.business.name.split('|').map((s) => s.trim())
    : [siteConfig.business.name, 'Digital Studio']

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden pt-16"
      style={{ backgroundColor: '#000' }}
    >
      {/* Subtle gradient orb — top right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, oklch(0.83 0.18 91 / 0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* ── MAIN CONTENT ───────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-20 relative z-10 py-16">

        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-10">
          <span
            className="block shrink-0 h-px w-8"
            style={{ backgroundColor: 'oklch(0.83 0.18 91)' }}
            aria-hidden="true"
          />
          <p
            className="text-[11px] font-semibold uppercase"
            style={{ letterSpacing: '0.28em', color: 'oklch(0.83 0.18 91)' }}
          >
            Web Design &nbsp;·&nbsp; Marketing &nbsp;·&nbsp; SEO
          </p>
        </div>

        {/* Giant heading — exact nomore-agency values */}
        <div className="flex items-end justify-between gap-8 mb-10">
          <h1
            className="font-black uppercase text-white"
            style={{
              fontSize: 'clamp(3.8rem, 10vw, 7.5rem)',
              lineHeight: '0.84',
              letterSpacing: '-0.04em',
            }}
          >
            <span className="block">{parts[0]}</span>
            <span className="block" style={{ color: 'oklch(0.83 0.18 91)' }}>
              {parts[1]}
            </span>
          </h1>

          {/* Stats block — right side, desktop only */}
          <div className="hidden lg:flex flex-col gap-6 shrink-0 pb-2">
            <div className="text-right">
              <p
                className="font-black text-white"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: '1', letterSpacing: '-0.04em' }}
              >
                5+
              </p>
              <p className="text-[11px] uppercase tracking-widest mt-1" style={{ color: '#828282' }}>
                Jahre Erfahrung
              </p>
            </div>
            <div className="text-right">
              <p
                className="font-black text-white"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: '1', letterSpacing: '-0.04em' }}
              >
                30+
              </p>
              <p className="text-[11px] uppercase tracking-widest mt-1" style={{ color: '#828282' }}>
                Projekte geliefert
              </p>
            </div>
          </div>
        </div>

        {/* Divider + tagline */}
        <div
          className="w-full h-px mb-8"
          style={{ backgroundColor: '#ffffff12' }}
          aria-hidden="true"
        />
        <p
          className="text-base md:text-lg font-light leading-relaxed mb-12 max-w-lg"
          style={{ color: '#828282' }}
        >
          {siteConfig.business.tagline}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Primary — white pill (exact nomore nav button style) */}
          <a
            href="#portfolio"
            className="inline-flex items-center gap-3 bg-white text-black font-medium uppercase cursor-pointer transition-all duration-200 hover:bg-[oklch(0.83_0.18_91)]"
            style={{
              borderRadius: '1000px',
              height: '48px',
              padding: '4px 24px 4px 20px',
              fontSize: '12px',
              letterSpacing: '0.15em',
            }}
          >
            Projekte ansehen
            <svg width="18" height="8" viewBox="0 0 18 8" fill="none" aria-hidden="true">
              <path d="M0 4H16M12 1L16 4L12 7" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>

          {/* Secondary — bordered */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center font-medium uppercase cursor-pointer transition-all duration-200"
            style={{
              borderRadius: '1000px',
              height: '48px',
              padding: '4px 24px',
              fontSize: '12px',
              letterSpacing: '0.15em',
              border: '1px solid #ffffff30',
              color: '#fff',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'oklch(0.83 0.18 91)'
              e.currentTarget.style.color = 'oklch(0.83 0.18 91)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#ffffff30'
              e.currentTarget.style.color = '#fff'
            }}
          >
            Zusammenarbeiten
          </a>
        </div>
      </div>

      {/* ── MARQUEE BAND ─────────────────────────────────────────── */}
      <div
        className="relative z-10 overflow-hidden py-4"
        style={{ borderTop: '1px solid #ffffff12' }}
        aria-hidden="true"
      >
        <div className="flex whitespace-nowrap hero-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-5 pr-10"
              style={{ color: '#4f4f4f', fontSize: '11px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' }}
            >
              <span style={{ color: 'oklch(0.83 0.18 91)', fontSize: '16px' }}>✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
