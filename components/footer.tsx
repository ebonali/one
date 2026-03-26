import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-center">
          
          {/* Logo/Branding */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="mb-4">
              <Image 
                src="/logo.webp" 
                alt="Movers Escargot Logo" 
                width={300} 
                height={100}
                className="h-16 md:h-20 w-auto"
              />
            </div>
            <p className="text-sm text-gray-500 font-medium max-w-xs transition-colors duration-500">
              Florida-based movers serving the entire Southeast and Beyond. Licensed, bonded, and surprisingly fast for a snail.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-5">
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-blue-800 flex items-center justify-center text-white hover:bg-blue-900 transition-all shadow-lg active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook w-5 h-5" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-900 transition-all shadow-lg active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="white"></path>
              </svg>
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center text-white hover:opacity-90 transition-all shadow-lg active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-5 h-5" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
              <Phone className="w-4 h-4 text-primary" />
              <span>(561) 951-0128</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
              <Mail className="w-4 h-4 text-primary" />
              <span>rybchinskiy@yahoo.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Lake Worth Beach, FL</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 mt-12 pt-8 text-center">
          <p className="text-xs font-bold text-gray-400">
            © 2026 Movers Escargot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
