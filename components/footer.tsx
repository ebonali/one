import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <Image src="/logo.webp" alt="Logo" width={140} height={40} className="h-10 w-auto" />
            </div>
            <p className="text-muted-foreground text-sm">
              Professional residential moving services with over 10 years of experience.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-primary transition">Residential Moves</a></li>
              <li><a href="#services" className="hover:text-primary transition">Packing & Unpacking</a></li>
              <li><a href="#services" className="hover:text-primary transition">Local Moving</a></li>
              <li><a href="#services" className="hover:text-primary transition">Storage Solutions</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#why-us" className="hover:text-primary transition">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition">Contact</a></li>
              <li><a href="#faq" className="hover:text-primary transition">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Get in Touch</h4>
            <p className="text-sm text-muted-foreground mb-2">
              <a href="tel:+15619510128" className="hover:text-primary transition">
                (561) 951-0128
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              <a href="mailto:rybchinskiy@yahoo.com" className="hover:text-primary transition">
                rybchinskiy@yahoo.com
              </a>
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Lake Worth Beach, FL
            </p>
          </div>
        </div>
        
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Move Smart. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition">Terms of Service</a>
              <a href="#" className="hover:text-primary transition">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
