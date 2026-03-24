import Image from 'next/image'
import { ExternalLink, Globe } from 'lucide-react'
import { siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'

function PortfolioCard({ project }: { project: typeof siteConfig.portfolio[0] }) {
  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-2xl',
        'bg-card border border-border',
        'transition-all duration-300',
        'hover:border-primary/50',
        'hover:shadow-[0_0_30px_-5px_var(--ring)]',
        project.featured && 'lg:col-span-2'
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        {project.thumbnailSrc ? (
          <Image
            src={project.thumbnailSrc}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="h-full flex items-center justify-center bg-gradient-to-br from-muted to-card">
            <Globe className="h-12 w-12 text-primary/30" />
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-background/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary font-bold border border-primary px-5 py-2.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors text-sm"
          >
            <ExternalLink className="h-4 w-4" />
            Live ansehen
          </a>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="font-bold text-lg text-foreground mb-1">{project.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full border border-primary/25 text-primary/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4">
        <p className="text-primary uppercase tracking-widest text-sm font-semibold text-center mb-3">
          Meine Arbeiten
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          Projekte, die{' '}
          <span className="text-primary">wirken</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {siteConfig.portfolio.map((project) => (
            <PortfolioCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
