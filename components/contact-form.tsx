'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FieldGroup, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    moveType: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! We will contact you shortly.')
    setFormData({ firstName: '', lastName: '', email: '', moveType: '', message: '' })
  }

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Don't Delay, Start Your Free Quote Today!
          </h2>
          <p className="text-muted-foreground mb-6">
            Call us at (602) 485-7901 or send us a message today!
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FieldGroup>
                <FieldLabel htmlFor="firstName">First Name</FieldLabel>
                <Input
                  id="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                  className="bg-background border-border text-foreground"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
                <Input
                  id="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                  className="bg-background border-border text-foreground"
                />
              </FieldGroup>
            </div>

            <FieldGroup>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-background border-border text-foreground"
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="moveType">Type of Move</FieldLabel>
              <Select value={formData.moveType} onValueChange={(value) => setFormData({ ...formData, moveType: value })}>
                <SelectTrigger id="moveType" className="bg-background border-border text-foreground">
                  <SelectValue placeholder="Select type of move" />
                </SelectTrigger>
                <SelectContent className="bg-background border-border">
                  <SelectItem value="residential">Residential Move</SelectItem>
                  <SelectItem value="local">Local Moving</SelectItem>
                  <SelectItem value="longdistance">Long Distance Moving</SelectItem>
                  <SelectItem value="specialty">Specialty Transport</SelectItem>
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="message">Message</FieldLabel>
              <Textarea
                id="message"
                placeholder="Tell us about your move..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-background border-border text-foreground min-h-32"
              />
            </FieldGroup>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-accent text-primary-foreground text-base py-6"
            >
              Get Your Free Quote
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
