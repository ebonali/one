export default function Stats() {
  const stats = [
    { value: '10,000+', label: 'Successful Moves' },
    { value: '3,500+', label: 'Happy Customers' },
    { value: '4.9', label: 'Average Rating' },
    { value: '10+ Years', label: 'Experience' },
  ]

  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
