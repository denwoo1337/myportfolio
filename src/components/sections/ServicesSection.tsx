import * as LucideIcons from 'lucide-react'
import { siteConfig } from '@/lib/config'

type LucideIcon = React.ComponentType<{ className?: string }>

export function ServicesSection() {
  return (
    <section id="leistungen" className="py-24 md:py-32" style={{ backgroundColor: '#000' }}>
      <div className="px-8 md:px-16 lg:px-20">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-8">
          <span
            className="block shrink-0 h-px w-8"
            style={{ backgroundColor: 'oklch(0.83 0.18 91)' }}
            aria-hidden="true"
          />
          <p
            className="font-semibold uppercase"
            style={{ fontSize: '11px', letterSpacing: '0.28em', color: 'oklch(0.83 0.18 91)' }}
          >
            Was ich biete
          </p>
        </div>

        {/* Giant heading */}
        <h2
          className="font-black uppercase text-white mb-16 max-w-3xl"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            lineHeight: '0.84',
            letterSpacing: '-0.04em',
          }}
        >
          Full-Spectrum<br />
          <span style={{ color: 'oklch(0.83 0.18 91)' }}>Digital</span>
        </h2>

        {/* White cards on black — nomore service card style */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, i) => {
            const Icon =
              ((LucideIcons as unknown) as Record<string, LucideIcon>)[service.icon] ??
              LucideIcons.Star
            return (
              <div
                key={service.title}
                className="group flex flex-col bg-white text-black cursor-default transition-transform duration-200 hover:-translate-y-1"
                style={{ borderRadius: '12px', padding: '32px', border: '1px solid #000' }}
              >
                {/* Number */}
                <span
                  className="font-mono mb-6 block"
                  style={{ fontSize: '12px', color: '#828282' }}
                >
                  0{i + 1}
                </span>

                {/* Icon */}
                <Icon className="h-8 w-8 mb-4" style={{ color: '#000' }} />

                {/* Title */}
                <h3
                  className="font-bold mb-3"
                  style={{ fontSize: '20px', letterSpacing: '-0.02em' }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="leading-relaxed mt-auto" style={{ fontSize: '14px', color: '#4f4f4f' }}>
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
