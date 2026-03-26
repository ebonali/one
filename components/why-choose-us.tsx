import { CheckCircle2, Award, Users, ShieldCheck, Zap } from 'lucide-react'

export default function WhyChooseUs() {
  const reasons = [
    'Over 10 years of professional moving experience',
    'Skilled movers trained in packing and handling',
    'Timely pickups and on-schedule deliveries',
    'Local and long-distance moving expertise',
    'Transparent pricing with no hidden fees',
  ]

  const stats = [
    { icon: <Award className="w-8 h-8" />, label: "Award Winning", sub: "Service" },
    { icon: <Users className="w-8 h-8" />, label: "10k+ Happy", sub: "Customers" },
    { icon: <ShieldCheck className="w-8 h-8" />, label: "Fully Insured", sub: "Protecting You" },
    { icon: <Zap className="w-8 h-8" />, label: "Fast & Precise", sub: "Execution" },
  ]

  return (
    <section id="why-us" className="py-20 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-gray-900 tracking-tight leading-tight">
              Why <span className="text-blue-800 tracking-tighter">Choose Us</span>
            </h2>
            <p className="text-gray-500 mb-8 text-lg font-medium leading-relaxed">
              We make every move safe, efficient, and stress-free. Our experienced team handles every item with the utmost care.
            </p>
            
            <div className="space-y-4">
              {reasons.map((reason) => (
                <div key={reason} className="flex gap-3 items-center group">
                  <div className="bg-blue-50 text-blue-800 p-1.5 rounded-full group-hover:bg-blue-800 group-hover:text-white transition-all duration-300">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="text-gray-900 text-base font-bold tracking-tight">{reason}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 relative">
            {stats.map((item, index) => (
               <div key={index} className="bg-gray-50 border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                  <div className="mb-4 text-blue-800 group-hover:scale-105 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <p className="text-lg font-extrabold text-gray-900 tracking-tight">{item.label}</p>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{item.sub}</p>
               </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
