import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default function FAQ() {
  const faqs = [
    {
      question: 'How Can Professional Moving Services Benefit Me?',
      answer: 'Professional movers save you time, effort, and stress. We handle all the heavy lifting, packing, and logistics while ensuring your belongings are protected and delivered safely to your new home.',
    },
    {
      question: 'What Services Do Moving Companies Provide?',
      answer: 'We offer residential moves, packing and unpacking services, furniture assembly and disassembly, specialty transport for delicate items, secure storage solutions, express moves, and comprehensive move planning and consultation.',
    },
    {
      question: 'Are There Flexible Storage Options?',
      answer: 'Yes, we provide both short-term and long-term storage solutions with complete security for your belongings during the moving process. Contact us for flexible storage arrangements tailored to your needs.',
    },
    {
      question: 'How Long Does a Residential Move Take?',
      answer: 'The duration depends on the size of your home and the distance. Local moves typically take 1-3 days, while long-distance moves may take 5-7 days. We provide accurate estimates during your consultation.',
    },
    {
      question: 'Can Movers Handle Fragile and Large Items?',
      answer: 'Absolutely! Our trained team specializes in handling fragile items like artwork and electronics, as well as large furniture pieces. We use proper packing materials and techniques to ensure everything arrives in perfect condition.',
    },
    {
      question: 'How Do I Get a Quote for Moving Services?',
      answer: 'You can get a free quote by contacting us at (602) 485-7901, sending us a message through our contact form, or scheduling a consultation. We provide transparent pricing with no hidden fees.',
    },
  ]

  return (
    <section id="faq" className="py-20 bg-card border-y border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Have questions? We have answers. Get in touch if you need more information.
        </p>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
