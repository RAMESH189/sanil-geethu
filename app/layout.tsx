import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' })
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

const metadataBase = new URL(SITE_URL)

export const metadata: Metadata = {
  title: 'Sanil & Geethu Wedding',
  description:
    'Join us in celebrating the wedding of Sanil & Geethu on August 17, 2026.',
  metadataBase,
  openGraph: {
    title: 'Sanil & Geethu Wedding',
    description:
      'Join us in celebrating the wedding of Sanil & Geethu on August 17, 2026.',
    url: '/',
    siteName: 'Sanil & Geethu Wedding',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sanil & Geethu Wedding Invitation',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sanil & Geethu Wedding',
    description:
      'Join us in celebrating the wedding of Sanil & Geethu on August 17, 2026.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-cream">
        {children}
        <Analytics />
      </body>
    </html>
  )
}