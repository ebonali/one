import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function AdditionalServices() {
  const services = [
    {
      icon: '📦',
      title: 'Packing & Repacking Assistance',
      description: 'We securely pack or repack items, ensuring fragile belongings and valuables remain safe during the move.',
    },
    {
      icon: '🛋️',
      title: 'Furniture Disassembly & Assembly',
      description: 'Large furniture is disassembled, transported safely, and reassembled at your new home without damage.',
    },
    {
      icon: '🚛',
      title: 'Specialty Transport',
      description: 'We handle oversized or delicate items like pianos, artwork, or gym equipment with extra care.',
    },
    {
      icon: '🔒',
      title: 'Secure Storage Solutions',
      description: 'Short-term or long-term storage options with full security for your belongings during the moving process.',
    },
    {
      icon: '⏱️',
      title: 'Express & Last-Minute Moves',
      description: 'Urgent relocations handled efficiently without compromising safety or quality.',
    },
    {
      icon: '💡',
      title: 'Move Planning & Consultation',
      description: 'We provide expert guidance and planning for complex moves to ensure a smooth process from start to finish.',
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          Additional Services We Offer
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          We provide a full range of professional moving services to make your relocation smooth and stress-free. Our team handles specialized tasks to meet every need.
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="bg-card border-border hover:border-primary transition">
              <CardHeader>
                <div className="text-3xl mb-3">{service.icon}</div>
                <CardTitle className="text-lg text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
