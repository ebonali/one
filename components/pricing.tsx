'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ScrollReveal from './scroll-reveal'

const tiers = [
  {
    category: "Studio / 1 Bedroom",
    title: "Studio & 1 Bedroom Moving Services",
    price: "$700",
    description: "South Florida Specialists",
    image: "https://images.squarespace-cdn.com/content/v1/69bee0d4d46b187254abd557/fba87d5f-c5d5-435f-af6a-6becd3ffa871/ChatGPT+Image+Mar+21%2C+2026%2C+03_28_30+PM.png"
  },
  {
    category: "2 Bedroom",
    title: "2 Bedroom Moving Services",
    price: "$900",
    description: "Palm Beach County",
    image: "https://images.squarespace-cdn.com/content/v1/69bee0d4d46b187254abd557/27f82a11-1ddd-452c-b678-8c53b62e39d5/ChatGPT+Image+Mar+21%2C+2026%2C+03_28_43+PM.png"
  },
  {
    category: "3+ Bedrooms",
    title: "3+ Bedroom Moving Services",
    price: "$1,200+",
    description: "Lake Worth Beach FL",
    image: "https://images.squarespace-cdn.com/content/v1/69bee0d4d46b187254abd557/c89d2576-7b6b-4217-88c3-8e1d11574c61/ChatGPT+Image+Mar+21%2C+2026%2C+03_28_49+PM.png"
  },
  {
    category: "Business & Commercial",
    title: "Commercial & Office Moving",
    price: "CUSTOM",
    description: "Palm Beach County & Beyond",
    image: "https://images.squarespace-cdn.com/content/v1/69bee0d4d46b187254abd557/060ecbfa-e2cf-4f8a-aac9-256b1f2c6edd/Gemini_Generated_Image_u6576nu6576nu657.png"
  }
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background transition-colors duration-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <ScrollReveal direction="down">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-blue/10 rounded-full text-accent-blue font-black text-[10px] uppercase tracking-[0.2em] mb-6 border border-accent-blue/20">
              Clear Pricing
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4 text-center">
              Simple, Honest, <br className="hidden md:block" />
              <span className="text-accent-blue">Transparent</span>
            </h2>
            <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
              No hidden fees. No surprises. Just Happy Moves.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tiers.map((tier, index) => (
            <ScrollReveal key={tier.category} delay={index * 0.1}>
              <div className="flex flex-col h-full bg-white rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-primary/10 overflow-hidden hover:scale-[1.03] hover:shadow-primary/15 transition-all duration-500 group">
                
                {/* Image Area - Pure Illustration now */}
                <div className="h-64 relative overflow-hidden">
                   <img 
                     src={tier.image} 
                     alt={tier.title} 
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                   />
                   {/* Discrete Category Badge */}
                   <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/80 backdrop-blur-sm shadow-sm rounded-lg text-[9px] font-black tracking-[0.1em] text-gray-900 uppercase">
                        {tier.category}
                      </span>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Content Area - All text consolidated at bottom for zero clashing */}
                <div className="p-8 flex flex-col items-center text-center flex-grow bg-white">
                  <h4 className="text-lg font-black text-gray-900 leading-tight mb-4 !text-gray-900 min-h-[3rem]">
                    {tier.title}
                  </h4>
                  
                  <div className="mb-8 w-full">
                    <div className="flex flex-col items-center">
                      <span className="text-4xl font-black text-primary tracking-tighter mb-1">{tier.price}</span>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none">
                        {tier.description}
                      </p>
                    </div>
                  </div>

                  <a href="#quote" className="w-full mt-auto">
                    <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-black tracking-tight rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98] group-hover:translate-y-[-2px]">
                      Get My Quote <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
