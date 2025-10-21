import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Malik & Co. — Reliable Power Solutions | Inverter Batteries, Car Batteries & Solar Products',
  description: 'Trusted dealer in Rohtak for inverter batteries, car batteries, and solar energy solutions. Quality products and prompt service for homes and businesses.',
  keywords: 'inverter batteries, car batteries, solar products, Rohtak, power solutions, Malik & Co',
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

