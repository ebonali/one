import { Boxes, Sofa, Truck, Lock, Zap, Lightbulb } from 'lucide-react'

export default function AdditionalServices() {
  const services = [
    {
      icon: <Boxes className="w-8 h-8" />,
      title: 'Repacking Assistance',
      description: 'We securely pack or repack items, ensuring fragile belongings and valuables remain safe.',
    },
    {
      icon: <Sofa className="w-8 h-8" />,
      title: 'Furniture Assembly',
      description: 'Large furniture is disassembled, transported safely, and reassembled at your new home.',
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Specialty Transport',
      description: 'We handle oversized or delicate items like pianos, artwork, or gym equipment with extra care.',
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Secure Storage',
      description: 'Short-term or long-term storage options with full security for your belongings.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Express Moves',
      description: 'Urgent relocations handled efficiently without compromising safety or quality.',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Move Planning',
      description: 'We provide expert guidance and planning for complex moves to ensure a smooth process.',
    },
  ]

  return (
    <section className="py-20 bg-background transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold mb-4 text-gray-900 tracking-tight">
            Additional Services
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto font-medium">
            We provide a full range of professional moving services to make your relocation smooth and stress-free.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="p-8 rounded-2xl bg-white/50 backdrop-blur-sm border border-primary/20 shadow-sm hover:shadow-md transition-all group">
              <div className="mb-6 p-4 rounded-xl bg-primary/20 text-gray-900 w-fit group-hover:bg-primary group-hover:text-gray-950 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-extrabold mb-4 text-gray-900 tracking-tight">{service.title}</h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
