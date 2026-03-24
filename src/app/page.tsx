import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { ContactMinimalSection } from '@/components/sections/ContactMinimalSection'
import { WhatsAppFab } from '@/components/ui/WhatsAppFab'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <ContactMinimalSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
