import { Truck, Home, Package, Sofa, Clock } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <Truck className="w-9 h-9 text-gray-900" />,
      title: 'Local Moving',
      description: 'Fast moves in your local area',
    },
    {
      icon: <Home className="w-9 h-9 text-gray-900" />,
      title: 'Residential Moving',
      description: 'Safe, reliable, and stress-free moves',
    },
    {
      icon: <Package className="w-9 h-9 text-gray-900" />,
      title: 'Packing & Unpacking',
      description: 'Careful packing and unpacking services',
    },
    {
      icon: <Sofa className="w-9 h-9 text-gray-900" />,
      title: 'Furniture Moving',
      description: 'We move all types of furniture',
    },
    {
      icon: <Clock className="w-9 h-9 text-gray-900" />,
      title: 'Last-Minute Moves',
      description: 'Same-day moving when you need it most',
    },
  ]

  return (
    <section id="services" className="py-12 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-4 sm:p-5 text-center hover:shadow-md hover:bg-white transition-all duration-200"
            >
              <div className="flex justify-center mb-2.5">
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                  {service.icon}
                </div>
              </div>
              <h3 className="font-bold text-[13px] sm:text-sm text-gray-900 mb-1 leading-tight">
                {service.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-500 leading-snug">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
