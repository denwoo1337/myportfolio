import Image from 'next/image'
import * as LucideIcons from 'lucide-react'
import { siteConfig } from '@/lib/config'

type LucideIcon = React.ComponentType<{ className?: string }>

export function AboutSection() {
  const { about } = siteConfig

  return (
    <section id="ueber-mich" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">

          {/* Left: Portrait or styled placeholder */}
          <div className="relative">
            {about.profileImageSrc ? (
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src={about.profileImageSrc}
                  alt="Portrait"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-primary/20" />
              </div>
            ) : (
              <div className="aspect-[4/5] rounded-2xl bg-card border border-border flex flex-col items-center justify-center gap-4 relative overflow-hidden">
                {/* Decorative gold glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse 80% 60% at 50% 80%, oklch(0.83 0.18 91 / 0.06) 0%, transparent 70%)',
                  }}
                  aria-hidden="true"
                />
                <span className="text-[6rem] font-black text-primary/15 select-none leading-none">
                  {about.highlights.length > 0 ? 'DN' : '?'}
                </span>
                <p className="text-muted-foreground text-sm">Portrait kommt noch</p>
              </div>
            )}
          </div>

          {/* Right: Text content */}
          <div>
            <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-4">
              Über mich
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-4">
              {about.headline}
            </h2>
            <p className="text-xl text-primary/80 mb-6 font-light">
              {about.subheadline}
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-10">
              {about.bio}
            </p>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-3">
              {about.highlights.map(({ label, icon }) => {
                const Icon = ((LucideIcons as unknown) as Record<string, LucideIcon>)[icon] ?? LucideIcons.Star
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                  >
                    <Icon className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
