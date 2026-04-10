import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import './globals.css'

// ── TODO: replace ── Update metadata for SEO
export const metadata: Metadata = {
  title: 'Lorraine Quezada · Portfolio',
  description:
    'Aspiring Software Developer and AI/ML Developer passionate about building innovative solutions through software development and artificial intelligence.',
  keywords: ['Lorraine Quezada', 'Software Developer', 'AI/ML', 'Portfolio', 'CIT-U'],
  icons:{
    icon: '/icon.ico',
  }
}

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '700', '800', '900'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning prevents Next.js hydration mismatch from theme detection
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${dmSans.variable}`}>
        {/*
          attribute="data-theme" so the selector [data-theme='dark'] in globals.css fires.
          defaultTheme="light" matches our :root tokens.
          enableSystem=false so users get a clean light default, not OS-dependent.
        */}
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
