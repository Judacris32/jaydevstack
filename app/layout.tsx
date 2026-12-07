import type { Metadata, Viewport } from 'next'
import '@fontsource/plus-jakarta-sans/500'
import '@fontsource/plus-jakarta-sans/600'
import '@fontsource/plus-jakarta-sans/700'
import '@fontsource/plus-jakarta-sans/800'
import '@fontsource/inter/400'
import '@fontsource/inter/500'
import '@fontsource/fraunces/500-italic'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { TabBar } from '@/components/layout/TabBar'
import { Footer } from '@/components/layout/Footer'
import { CtaBanner } from '@/components/layout/CtaBanner'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { PwaRegister } from '@/components/layout/PwaRegister'
import { themeScript } from '@/components/layout/ThemeToggle'
import { SITE_URL, STUDIO } from '@/content/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${STUDIO.name}, ${STUDIO.tagline.toLowerCase()}`, template: `%s · ${STUDIO.name}` },
  description: STUDIO.description,
  applicationName: STUDIO.name,
  appleWebApp: { capable: true, title: STUDIO.shortName, statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
  openGraph: { type: 'website', siteName: STUDIO.name, locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#0B0A14',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ember focus:px-5 focus:py-3 focus:text-night">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <CtaBanner />
        <Footer />
        <TabBar />
        <CommandPalette />
        <PwaRegister />
      </body>
    </html>
  )
}
