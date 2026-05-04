import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://focusonfree.us'),
  title: {
    default: 'Focus on Free US | Coming Soon',
    template: '%s | Focus on Free US',
  },
  description: 'A US-focused resource page is reserved and coming soon.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://focusonfree.us/',
    siteName: 'Focus on Free US',
    title: 'Focus on Free US | Coming Soon',
    description: 'A US-focused resource page is reserved and coming soon.',
  },
  twitter: {
    card: 'summary',
    title: 'Focus on Free US | Coming Soon',
    description: 'A US-focused resource page is reserved and coming soon.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
