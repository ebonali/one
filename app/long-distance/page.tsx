import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import ContactForm from '@/components/contact-form'
import { CheckCircle2, Truck, Shield, Clock } from 'lucide-react'
import Image from 'next/image'

export default function LongDistancePage() {
  const features = [
    {
      title: "State-to-State Moving",
      description: "We cover FL, GA, AL, SC, TN and beyond with dedicated routes.",
      icon: <Truck className="w-8 h-8 text-primary" />
    },
    {
      title: "Full Cargo Insurance",
      description: "Your belongings are protected during the entire journey with comprehensive coverage.",
      icon: <Shield className="w-8 h-8 text-primary" />
    },
    {
      title: "Fixed Pricing",
      description: "No hidden fees or surprise costs. We provide guaranteed quotes for your long distance move.",
      icon: <CheckCircle2 className="w-8 h-8 text-primary" />
    },
    {
      title: "GPS Tracking",
      description: "Stay updated on the exact location of your belongings at all times.",
      icon: <Clock className="w-8 h-8 text-primary" />
    }
  ]

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-16 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto font-sans">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
              Long Distance <br/>
              <span className="text-blue-800 tracking-tighter">Moving Specialists</span>
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              Crossing state lines? We've got you covered. Reliable, insured, and professional long distance relocations tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="mb-6 p-4 rounded-xl bg-blue-50 w-fit group-hover:bg-blue-800 group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-black mb-4 text-gray-900 tracking-tight">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200">
               <Image 
                 src="/hero-movers.png" 
                 alt="Long distance move" 
                 fill 
                 className="object-cover"
               />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-black mb-6 text-gray-900 tracking-tight">Dedicated to Your Journey</h2>
              <p className="text-base text-gray-500 mb-8 leading-relaxed">
                Unlike other movers, we provide dedicated trucks for your long distance move. That means your belongings aren't mixed with other customers' items, reducing risk and ensuring faster delivery.
              </p>
              <ul className="space-y-4">
                {["Dedicated delivery timelines", "Expert packing for long hauls", "Direct point-to-point transport"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-gray-900">
                    <CheckCircle2 className="w-5 h-5 text-blue-800" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  )
}
