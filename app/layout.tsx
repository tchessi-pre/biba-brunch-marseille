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
