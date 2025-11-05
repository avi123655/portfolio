import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'


const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Avish - Full-Stack Developer | AI & UI Enthusiast',
  description: 'Portfolio of Avish - Full-Stack Developer specializing in React, Next.js, Node.js, and AI integration. Explore my projects and get in touch!',
  keywords: 'Avish, Full-Stack Developer, React, Next.js, Node.js, AI, UI/UX, Portfolio, Web Development, JavaScript, TypeScript',
  authors: [{ name: 'Avish' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Avish - Full-Stack Developer Portfolio',
    description: 'Explore the portfolio of Avish, a passionate full-stack developer and AI enthusiast.',
    type: 'website',
    url: 'https://avish-portfolio.vercel.app',
    siteName: 'Avish Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avish - Full-Stack Developer Portfolio',
    description: 'Explore the portfolio of Avish, a passionate full-stack developer and AI enthusiast.',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}