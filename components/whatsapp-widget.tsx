'use client'

import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WhatsAppWidget() {
  const whatsappUrl = "https://api.whatsapp.com/send/?phone=15619510128&text&type=phone_number&app_absent=0"

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-[100]"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center pointer-events-auto"
      >
        {/* Pulse effect */}
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75 group-hover:bg-green-400 group-hover:scale-125 transition-all"></span>
        
        {/* Main button */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110 active:scale-95 group-hover:bg-green-600">
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white stroke-none">
            <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>
          </svg>
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-4 whitespace-nowrap rounded-lg bg-background border border-border px-4 py-2 text-sm font-medium text-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100 hidden md:block">
          Need help? Message us!
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 border-y-8 border-y-transparent border-l-8 border-l-background"></div>
        </div>
      </a>
    </motion.div>
  )
}
