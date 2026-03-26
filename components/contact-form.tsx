'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Calculator } from 'lucide-react'
import Image from 'next/image'
import ScrollReveal from './scroll-reveal'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    details: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! We will contact you shortly.')
    setFormData({ name: '', phone: '', email: '', details: '' })
  }

  return (
    <section id="quote" className="relative py-20 px-4 bg-background overflow-hidden transition-colors duration-500">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-primary/10 -z-10" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <ScrollReveal direction="down" delay={0.1}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-[1.2] mb-4">
              Get Your Free Quote!
            </h2>
            <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
              Fill out the form below and get a no-obligation quote today.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-primary/10 border border-primary/20 overflow-hidden flex flex-col lg:flex-row">

            {/* Form Side */}
            <div className="w-full lg:w-1/2 p-8 md:p-14">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-primary/20 p-3 rounded-xl text-gray-900">
                  <Calculator className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 leading-tight">Fast & Accurate Pricing</h3>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">No Hidden Fees</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <Input
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-xl px-5 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                    <Input
                      placeholder="(555) 000-0000"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-xl px-5 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                    <Input
                      placeholder="john@example.com"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="h-14 bg-gray-50/50 border-gray-100 focus:bg-white rounded-xl px-5 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700 ml-1">Move Details</label>
                  <Textarea
                    placeholder="Tell us about your move..."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    required
                    className="min-h-[120px] bg-gray-50/50 border-gray-100 focus:bg-white rounded-xl px-5 py-4 text-base text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-16 bg-primary hover:bg-primary/90 text-gray-950 text-lg font-black tracking-tight rounded-xl shadow-lg shadow-primary/25 transition-all outline-none focus:outline-none focus:ring-4 focus:ring-primary/20 active:scale-[0.98] mt-4"
                >
                  Submit Request
                </Button>
              </form>
            </div>

            {/* Image Side - Refined Integration, no floating text overlay */}
            <div className="w-full lg:w-1/2 relative min-h-[350px] lg:min-h-0">
              <Image
                src="/ngKMr.jpg"
                alt="Mover Escargot Service Professional"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Subtle Gradient Overlay along left edge for seamless transition */}
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-gray-900/40 via-transparent to-transparent opacity-80" />
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
