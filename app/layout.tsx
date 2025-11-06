import '@/styles/globals.css'
import type { Metadata } from 'next'
import { Montserrat, Roboto } from 'next/font/google'

const mont = Montserrat({ subsets: ['latin'], variable: '--font-heading', weight: ['600','700','800'] })
const robo = Roboto({ subsets: ['latin'], variable: '--font-body', weight: ['300','400','500'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.goldenstatett.com'),
  title: 'Golden State Ping Pong | Milpitas, CA',
  description: 'Open play, private & group coaching, and leagues in Milpitas, CA.',
  openGraph: {
    title: 'Golden State Ping Pong',
    description: 'Milpitas ping pong community',
    url: 'https://www.goldenstatett.com',
    siteName: 'Golden State Ping Pong',
    images: [{ url: '/images/hero.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website'
  },
  robots: { index: true, follow: true }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mont.variable} ${robo.variable}`}>
      {/* bg-neutral-50 gives a soft paper tone site-wide */}
      <body className="bg-neutral-50 text-neutralDark antialiased">
        {children}
      </body>
    </html>
  )
}

