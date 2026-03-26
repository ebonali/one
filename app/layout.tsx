import type { Metadata } from 'next'
import { Fredoka, Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const fredoka = Fredoka({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-fredoka'
});

const nunito = Nunito({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-nunito'
});

export const metadata: Metadata = {
  title: 'Movers Escargot - Professional Moving Services You Can Trust',
  description: 'Fast, safe, and reliable residential and commercial moving services. Local & long-distance movers with over 10 years of experience.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${fredoka.variable} ${nunito.variable}`} style={{ colorScheme: 'light' }}>
      <body className="font-nunito antialiased bg-white text-gray-950">
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  )
}
