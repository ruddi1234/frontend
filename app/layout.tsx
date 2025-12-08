import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SITE } from '@/constants'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: 'Premium battery packs and EV charging solutions for fleets, OEMs, and distributors. B2B electric vehicle and battery technology partner.',
  keywords: 'EV batteries, electric vehicle charging, battery packs, fleet charging, B2B batteries, EV solutions, Malik & Company',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

