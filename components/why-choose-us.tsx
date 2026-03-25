import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function WhyChooseUs() {
  const reasons = [
    'Over 10 years of professional moving experience',
    'Skilled movers trained in packing and furniture handling',
    'Timely pickups and on-schedule deliveries',
    'Local and long-distance moving expertise',
    'Transparent pricing with no hidden fees',
  ]

  return (
    <section id="why-us" className="py-20 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Why Choose Us
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              We make every move safe, efficient, and stress-free. We provide fast, reliable home moving services for residences of all sizes. Our experienced team carefully handles every item, ensuring safe transport and efficient delivery.
            </p>
            
            <div className="space-y-4">
              {reasons.map((reason) => (
                <div key={reason} className="flex gap-4 items-start">
                  <div className="text-primary text-xl font-bold">✓</div>
                  <p className="text-foreground">{reason}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <Card key={item} className="bg-background border-border h-40 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">📦</div>
                  <p className="text-xs text-muted-foreground">Quality Service</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
