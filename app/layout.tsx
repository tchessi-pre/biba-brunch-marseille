import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Biba Brunch Marseille | Le meilleur brunch près du Vieux-Port',
  description: 'Découvrez Biba Brunch Marseille, le brunch américain fait maison près du Vieux-Port. Pancakes, Eggs Benedict, Avocado Toast et plus encore. 100% halal.',
  keywords: ['brunch marseille', 'meilleur brunch marseille', 'brunch vieux-port', 'restaurant brunch marseille', 'brunch halal marseille'],
  generator: 'v0.app',
  openGraph: {
    title: 'Biba Brunch Marseille | Le meilleur brunch près du Vieux-Port',
    description: 'Découvrez Biba Brunch Marseille, le brunch américain fait maison près du Vieux-Port. 100% halal.',
    locale: 'fr_FR',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
