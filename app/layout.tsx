import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { arizonia, gugi, inter, playfair } from '@/lib/fonts'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  title: 'Biba Brunch Marseille | Le meilleur brunch près du Vieux-Port',
  description: 'Découvrez Biba Brunch Marseille, le brunch américain fait maison près du Vieux-Port. Pancakes, Eggs Benedict, Avocado Toast et plus encore. 100% halal.',
  keywords: ['brunch marseille', 'meilleur brunch marseille', 'brunch vieux-port', 'restaurant brunch marseille', 'brunch halal marseille'],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Biba Brunch Marseille | Le meilleur brunch près du Vieux-Port',
    description: 'Découvrez Biba Brunch Marseille, le brunch américain fait maison près du Vieux-Port. 100% halal.',
    url: '/',
    siteName: 'Biba Brunch Marseille',
    images: [
      {
        url: '/images/hero-brunch.jpg',
        width: 1024,
        height: 1024,
        alt: 'Brunch Biba Brunch Marseille',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Biba Brunch Marseille | Le meilleur brunch près du Vieux-Port',
    description: 'Découvrez Biba Brunch Marseille, le brunch américain fait maison près du Vieux-Port. 100% halal.',
    images: ['/images/hero-brunch.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Biba Brunch Marseille",
    url: siteUrl,
    image: [`${siteUrl}/images/hero-brunch.jpg`],
    telephone: "+33788202512",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4 Bis Rue du Jeune Anacharsis",
      addressLocality: "Marseille",
      postalCode: "13001",
      addressCountry: "FR",
    },
    servesCuisine: ["Brunch", "Cuisine américaine"],
    sameAs: ["https://www.instagram.com/biba_marseille/"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "10:00",
        closes: "17:00",
      },
    ],
  }

  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable} ${arizonia.variable} ${gugi.variable} font-sans antialiased`}>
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
