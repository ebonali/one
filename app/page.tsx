'use client'

import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Services from '@/components/services'
import WhyChooseUs from '@/components/why-choose-us'
import AdditionalServices from '@/components/additional-services'
import FAQ from '@/components/faq'
import ContactForm from '@/components/contact-form'
import Footer from '@/components/footer'
import ScrollReveal from '@/components/scroll-reveal'
import WhatsAppWidget from '@/components/whatsapp-widget'

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navigation />
      
      <Hero />
      
      <ScrollReveal>
        <Stats />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <Services />
      </ScrollReveal>

      <ScrollReveal direction="left">
        <WhyChooseUs />
      </ScrollReveal>

      <ScrollReveal direction="right">
        <AdditionalServices />
      </ScrollReveal>

      <ScrollReveal>
        <FAQ />
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <ContactForm />
      </ScrollReveal>

      <Footer />
      
      <WhatsAppWidget />
    </main>
  )
}
