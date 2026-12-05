import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Instrument_Serif, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ChatWidget } from '@/components/chat-widget'
import { Analytics } from '@/components/analytics'
import { AGENCY_NAME, AGENCY_TAGLINE, AGENCY_DESCRIPTION } from '@/lib/positioning'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://djaouad.is-a.dev'),
  alternates: {
    canonical: './',
  },
  verification: {
    google: "2-f-fZA5ktbCA2ZxyVF2aZE0unAd1EsHsMbW7MO1XEc",
    other: {
      "msvalidate.01": "C51CDA99ED5014CBAB8480F6E66FC408",
    },
  },
  title: `${AGENCY_NAME} | ${AGENCY_TAGLINE}`,
  description: AGENCY_DESCRIPTION,
  openGraph: {
    title: `${AGENCY_NAME} | ${AGENCY_TAGLINE}`,
    description: AGENCY_DESCRIPTION,
    url: 'https://djaouad.is-a.dev',
    siteName: AGENCY_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://djaouad.is-a.dev/og-image',
        width: 1200,
        height: 630,
        alt: `${AGENCY_NAME} - ${AGENCY_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${AGENCY_NAME} | ${AGENCY_TAGLINE}`,
    description: AGENCY_DESCRIPTION,
    images: ['https://djaouad.is-a.dev/og-image'],
  },
  icons: {
    icon: [
      {
        url: '/favicon-64.png',
        type: 'image/png',
        sizes: '64x64',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: [
      {
        url: '/favicon-256.png',
        type: 'image/png',
        sizes: '256x256',
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0c10',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plexMono.variable} font-sans antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main">{children}</div>
        <Footer />
        <ChatWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: AGENCY_NAME,
              alternateName: 'Jawad Tech',
              url: 'https://djaouad.is-a.dev',
              logo: 'https://djaouad.is-a.dev/icon.svg',
              description: AGENCY_DESCRIPTION,
              email: 'mailto:contact@djaouad.is-a.dev',
              telephone: '+213780688125',
              address: { '@type': 'PostalAddress', addressRegion: 'Remote, worldwide' },
              knowsAbout: [
                'AI agent development',
                'LangGraph',
                'tool calling',
                'RAG',
                'vector search',
                'pgvector',
                'LLM evaluation',
                'multi-tenant SaaS',
                'Next.js',
                'NestJS',
                'PostgreSQL',
                'React',
                'React Native',
                'TypeScript',
                'Node.js',
                'Full-stack development',
              ],
              sameAs: [
                'https://github.com/djoudad292',
                'https://linkedin.com/in/djaouad-frih',
              ],
            }),
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}