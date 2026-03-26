'use client'

import { MapPin } from 'lucide-react'
import ScrollReveal from './scroll-reveal'

const areas = [
  {
    emoji: "🌴",
    state: "Florida",
    region: "Home Base",
    color: "from-blue-400 to-primary"
  },
  {
    emoji: "🍑",
    state: "Georgia",
    region: "Atlanta & beyond",
    color: "from-orange-400 to-primary"
  },
  {
    emoji: "🌙",
    state: "Alabama",
    region: "Gulf Coast & north",
    color: "from-indigo-400 to-primary"
  },
  {
    emoji: "🌿",
    state: "Tennessee",
    region: "Nashville & Memphis",
    color: "from-green-400 to-primary"
  },
  {
    emoji: "🍊",
    state: "South Carolina",
    region: "Charleston & upstate",
    color: "from-amber-400 to-primary"
  },
  {
    emoji: "🏖️",
    state: "Nationwide",
    region: "Ask about long-distance",
    color: "from-cyan-400 to-primary"
  }
]

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-24 bg-background transition-colors duration-500 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/10 rounded-full text-accent-blue font-black text-xs uppercase tracking-widest mb-6 border border-accent-blue/20">
              <MapPin className="w-3.5 h-3.5" />
              Service Area
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">
              Moving Companies Serving the <span className="text-accent-blue">Southeast</span>
            </h2>
            <p className="text-lg text-gray-500 font-medium max-w-3xl mx-auto">
              Based in Lake Worth Beach, FL — serving Palm Beach Gardens, Wellington, Jupiter, Boca Raton, Riviera Beach & all neighboring states.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {areas.map((area, index) => (
            <ScrollReveal key={area.state} delay={index * 0.1} direction="up">
              <div className="group relative bg-white p-6 rounded-3xl shadow-xl shadow-primary/5 border border-primary/10 hover:shadow-primary/15 transition-all duration-500 text-center flex flex-col items-center hover:-translate-y-2">
                <div className="mb-4 text-4xl transform group-hover:scale-125 transition-transform duration-300">
                  {area.emoji}
                </div>
                <h4 className="font-black text-gray-900 mb-1 tracking-tight text-lg">
                  {area.state}
                </h4>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                  {area.region}
                </p>
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r ${area.color} rounded-full group-hover:w-1/2 transition-all duration-500 opacity-60`} />
              </div>
            </ScrollReveal>
          ))}
        </div>


      </div>
    </section>
  )
}
