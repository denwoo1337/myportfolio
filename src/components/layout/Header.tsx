import Link from 'next/link'
import { siteConfig } from '@/lib/config'

export function Header() {
  const { whatsapp, whatsappMessage } = siteConfig.social
  const waUrl = `https://wa.me/${whatsapp}${whatsappMessage ? `?text=${encodeURIComponent(whatsappMessage)}` : ''}`
  const brandName = siteConfig.business.name.split('|')[0].trim()

  return (
    <header
      className="fixed top-0 z-40 w-full backdrop-blur-sm"
      style={{ backgroundColor: '#00000090', borderBottom: '1px solid #ffffff0d' }}
    >
      <div className="flex h-16 items-center justify-between px-8 md:px-16 lg:px-20">
        {/* Logo */}
        <Link
          href="/"
          className="font-black text-white uppercase"
          style={{ fontSize: '14px', letterSpacing: '0.1em' }}
        >
          {brandName} <span style={{ color: 'oklch(0.83 0.18 91)' }}>©</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { href: '#ueber-mich', label: 'Über mich' },
            { href: '#leistungen', label: 'Leistungen' },
            { href: '#portfolio', label: 'Portfolio' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-white/50 hover:text-white transition-colors duration-200"
              style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase' }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA — pill button, white bg, black text (exact nomore style) */}
        <Link
          href="#kontakt"
          className="hidden md:inline-flex items-center bg-white text-black hover:bg-[oklch(0.83_0.18_91)] transition-colors duration-200 font-medium uppercase cursor-pointer"
          style={{
            borderRadius: '1000px',
            height: '40px',
            padding: '4px 20px',
            fontSize: '11px',
            letterSpacing: '0.15em',
          }}
        >
          Let&apos;s talk
        </Link>

        {/* Mobile CTA */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="md:hidden inline-flex items-center bg-white text-black font-medium uppercase"
          style={{
            borderRadius: '1000px',
            height: '36px',
            padding: '4px 16px',
            fontSize: '11px',
            letterSpacing: '0.15em',
          }}
        >
          Kontakt
        </a>
      </div>
    </header>
  )
}
