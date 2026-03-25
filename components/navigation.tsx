import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import Image from 'next/image'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

export default function Navigation() {
  const NavItems = () => (
    <>
      <a href="#services" className="text-foreground hover:text-primary transition font-medium">Services</a>
      <a href="#why-us" className="text-foreground hover:text-primary transition font-medium">Why Us</a>
      <a href="#faq" className="text-foreground hover:text-primary transition font-medium">FAQ</a>
    </>
  )

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-2">
              <Image src="/logo.webp" alt="Logo" width={140} height={40} className="h-10 w-auto" priority />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <NavItems />
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">Get Quote</Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="p-6">
                <SheetHeader>
                  <SheetTitle className="text-left text-primary font-bold">
                    <Image src="/logo.webp" alt="Logo" width={120} height={35} className="h-8 w-auto" />
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 mt-10">
                  <NavItems />
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full">Get Quote</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}

