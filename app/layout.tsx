import '@fontsource-variable/inter'
import '@fontsource-variable/playfair-display'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rajesh Kumar Soni — Group CHRO | VP Human Resources',
  description:
    'Rajesh Kumar Soni is a Group CHRO with 32+ years of HR leadership across Telecom, IT Services, Consumer Electronics, and Manufacturing. Strategic advisor to Boards and Promoters.',
  generator: 'v0.app',
  keywords: [
    'CHRO',
    'Chief Human Resources Officer',
    'VP HR',
    'HR Leadership',
    'Group HR',
    'Rajesh Kumar Soni',
    'Executive HR',
    'HR Strategy',
  ],
  authors: [{ name: 'Rajesh Kumar Soni' }],
  openGraph: {
    title: 'Rajesh Kumar Soni — Group CHRO | VP Human Resources',
    description:
      '32+ years of HR leadership. Trusted advisor to Boards and Promoters. Driving people strategy and organizational transformation.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf9f7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
