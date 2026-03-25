import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Services() {
  const services = [
    {
      icon: '📦',
      title: 'Residential Moves',
      description: 'Moving homes requires careful planning and handling. We manage everything from small apartments to full houses with safe transport and organized execution.',
    },
    {
      icon: '🎁',
      title: 'Packing & Unpacking',
      description: 'Improper packing can damage valuables. Our team uses secure materials and systematic packing to ensure everything arrives intact and is unpacked efficiently.',
    },
    {
      icon: '🎯',
      title: 'Local Moving',
      description: 'Short-distance moves still need precision. We provide fast and cost-effective local moving services with timely pickup and delivery.',
    },
  ]

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          Our Services
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          We provide safe, efficient home moving for apartments and full houses. Our team handles packing, loading, transport, and furniture assembly with care.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="bg-card border-border hover:border-primary transition">
              <CardHeader>
                <div className="text-4xl mb-4">{service.icon}</div>
                <CardTitle className="text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base">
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
