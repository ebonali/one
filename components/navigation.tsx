'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out ${isScrolled ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 bg-white shadow-sm'}`}>
      <div className="max-w-7xl mx-auto h-40 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="shrink-0">
          <a href="/" className="flex items-center group">
            <Image
              src="/logo.webp"
              alt="Movers Escargot"
              width={400}
              height={140}
              className="h-28 md:h-32 w-auto transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </a>
        </div>
      </div>
    </nav>
  )
}
