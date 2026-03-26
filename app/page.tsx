'use client'

import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Services from '@/components/services'
import Pricing from '@/components/pricing'
import Testimonials from '@/components/testimonials'
import ServiceArea from '@/components/service-area'
import Footer from '@/components/footer'
import WhatsAppWidget from '@/components/whatsapp-widget'

export default function Home() {
  return (
    <main className="min-h-screen bg-background transition-colors duration-500">
      <Navigation />
      <Hero />
      <Services />
      <Testimonials />
      <Pricing />
      <ServiceArea />
      <Footer />
      <WhatsAppWidget />
    </main>
  )
}
