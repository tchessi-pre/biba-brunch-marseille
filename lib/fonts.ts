import { Playfair_Display, Inter, Arizonia, Gugi } from 'next/font/google'

export const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const arizonia = Arizonia({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-arizonia',
  display: 'swap',
})

export const gugi = Gugi({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gugi',
  display: 'swap',
})
