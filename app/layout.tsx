import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display, Manrope } from 'next/font/google'
import './globals.css'

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://structace.in'),
  title: 'Struct ACE Engineers — Civil Contract Works, Chennai',
  description:
    'Struct ACE Engineers is a civil contracting firm in Chennai led by P. Dhayanithi, delivering residential, commercial and institutional construction with strict quality control and timely completion.',
  keywords: [
    'Struct ACE Engineers',
    'civil contractor Chennai',
    'residential construction',
    'commercial construction',
    'institutional construction',
    'Anna Nagar',
  ],
  openGraph: {
    title: 'Struct ACE Engineers',
    description: 'Civil contract works — quality and timely completion. Residential & commercial construction in Chennai.',
    url: 'https://structace.in/',
    siteName: 'Struct ACE Engineers',
    images: ['/images/hero-facade.png'],
    type: 'website',
  },
  icons: { icon: '/images/original/logo.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f3ee',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
