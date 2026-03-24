import Link from 'next/link'
import { siteConfig } from '@/lib/config'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const brandName = siteConfig.business.name.split('|')[0].trim()

  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="font-black text-foreground">{brandName}</p>
        <div className="flex gap-6">
          <Link href="/impressum" className="hover:text-foreground transition-colors">
            Impressum
          </Link>
          <Link href="/datenschutz" className="hover:text-foreground transition-colors">
            Datenschutz
          </Link>
        </div>
        <p>© {currentYear} · Alle Rechte vorbehalten</p>
      </div>
    </footer>
  )
}
