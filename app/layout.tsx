import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import CosmicBadge from '@/components/CosmicBadge'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Atelie Perla - Elegance Tailored to Perfection',
  description: 'Luxury tailoring atelier in Fier, Albania. Custom clothing, bridal gowns, evening wear, men\'s suits, and expert alterations. Handcrafted fashion with modern elegance.',
  keywords: 'tailoring, custom clothing, bridal gowns, evening wear, mens suits, alterations, luxury fashion, Fier Albania, handmade clothing',
  authors: [{ name: 'Atelie Perla' }],
  openGraph: {
    title: 'Atelie Perla - Elegance Tailored to Perfection',
    description: 'Luxury tailoring atelier specializing in custom clothing, bridal gowns, and elegant fashion in Fier, Albania.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Access environment variable on server side
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className="antialiased">
        {children}
        {/* Pass bucket slug as prop to client component */}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}