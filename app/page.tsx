
import HeroSection from '@/components/hero-section'
import ServicesSection from '@/components/services-section'
import BenefitsSection from '@/components/benefits-section'
import CaseStudiesSection from '@/components/case-studies-section'
import ContactSection from '@/components/contact-section'
import Header from '@/components/header'
import Footer from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <CaseStudiesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
