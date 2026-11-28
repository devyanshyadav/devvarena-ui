import { GoogleAnalytics } from '@next/third-parties/google';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { GeistMono } from 'geist/font/mono';
import { GeistPixelSquare } from 'geist/font/pixel/square';
import { GeistSans } from 'geist/font/sans';
import { GeistSerif } from 'geist/font/serif';
import Script from 'next/script';
import { SiteThemeProvider } from '@/components/theme/site-theme';
import './global.css';
import type { Metadata, Viewport } from 'next';
import { githubUrl } from '@/lib/docs/layout.shared';
import { appName, siteDescription, siteTitle } from '@/lib/docs/shared';
import { siteUrl } from '@/lib/registry/registry';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: `%s | ${appName}` },
  description: siteDescription,
  authors: [{ name: 'Devyansh Yadav', url: githubUrl }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: appName,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: siteTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  icons: { icon: '/logo.png', apple: '/logo.png' },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistSerif.variable} ${GeistPixelSquare.variable}`}
    >
      {process.env.NODE_ENV === 'development' && process.env.REACT_SCAN === '1' && (
        <Script
          id="react-scan"
          src="https://unpkg.com/react-scan@0.5.7/dist/auto.global.js"
          integrity="sha384-DDZCsimcjpG92OUulxf7DHi4rGS/fNIW7lC5DT8+5ftaTDiUKfzIq+pDTUbPjC86"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
      )}
      <body className="flex flex-col min-h-screen">
        <RootProvider theme={{ defaultTheme: 'dark', enableSystem: false }}>
          <SiteThemeProvider>{children}</SiteThemeProvider>
        </RootProvider>
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
