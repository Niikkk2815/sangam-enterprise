import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sangam-enterprise.in'),
  title: 'Sangam Enterprise | Pump Erection & Commissioning, Grinding & Engineering — Vadodara',
  description:
    'Sangam Enterprise — GST-registered pump erection, commissioning, turbine runner machining, CNC machining, grinding, balancing, turbine fitment, sand blasting, painting & packaging services in Vadodara, Gujarat. 50+ skilled employees, 15+ years excellence. Trusted partner of Xylem, Voith, KBL-Pune, Jyoti Labs.',
  icons: {
    icon: [
      {
        url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 2L35.588 11V29L20 38L4.412 29V11L20 2Z" fill="%231a2e5e"/><path d="M20 2L35.588 11L20 11L4.412 11L20 2Z" fill="%23d97706" opacity="0.9"/><text x="10" y="25.5" font-family="Arial, sans-serif" font-weight="800" font-size="13" fill="white" letter-spacing="-0.5">SE</text></svg>',
        type: 'image/svg+xml',
      },
      '/favicon.jpg'
    ],
    shortcut: '/favicon.jpg',
    apple: '/favicon.jpg',
  },
  keywords: [
    'pump erection Vadodara',
    'pump commissioning Gujarat',
    'turbine runner machining',
    'turbine runner assembly',
    'industrial pump installation',
    'mechanical erection services',
    'pump alignment and balancing',
    'turbine runner manufacturing',
    'grinding works',
    'balancing services',
    'turbine fitment works',
    'sand blasting services',
    'painting & coating services',
    'industrial services Makarpura',
    'Sangam Enterprise',
    'manufacturing services Gujarat',
    'industrial services Karelibaug',
    'precision machining Vadodara',
    'turbine component machining',
  ],
  authors: [{ name: 'Sangam Enterprise', url: 'https://sangam-enterprise.in' }],
  creator: 'Sangam Enterprise',
  publisher: 'Sangam Enterprise',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://sangam-enterprise.in',
    siteName: 'Sangam Enterprise',
    title: 'Sangam Enterprise | Pump Erection & Commissioning Services',
    description:
      'Leading pump erection, commissioning, turbine runner machining, grinding, balancing, and precision engineering services in Vadodara. Trusted by Xylem, Voith, KBL-Pune.',
    images: [
      {
        url: '/images/hero-fabrication.jpg',
        width: 1200,
        height: 630,
        alt: 'Sangam Enterprise Industrial Services Facility',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sangam Enterprise | Industrial Services',
    description: 'Quality industrial services, grinding, balancing, and engineering services in Vadodara.',
    images: ['/images/hero-fabrication.jpg'],
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#1f3a93',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1f3a93" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="application-name" content="Sangam Enterprise" />
        <meta name="apple-mobile-web-app-title" content="Sangam Enterprise" />
        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Sangam Enterprise',
              image: 'https://sangam-enterprise.in/images/hero-fabrication.jpg',
              description:
                'Industrial services including pump erection, commissioning, turbine runner machining, grinding, balancing, turbine fitment, sand blasting, painting, and precision engineering services',
              url: 'https://sangam-enterprise.in',
              telephone: '+91-9974880864',
              email: 'info@sangamenterprise.in',
              address: [
                {
                  '@type': 'PostalAddress',
                  streetAddress: 'Shop No. 1-2, Jalaram Complex, Bahuchraji Road',
                  addressLocality: 'Karelibaug',
                  addressRegion: 'Gujarat',
                  postalCode: '390018',
                  addressCountry: 'IN',
                  name: 'Office',
                },
                {
                  '@type': 'PostalAddress',
                  streetAddress: '888/2, G.I.D.C., Near Bhumi Char Rasta',
                  addressLocality: 'Makarpura',
                  addressRegion: 'Gujarat',
                  addressCountry: 'IN',
                  name: 'Workshop',
                },
              ],
              areaServed: ['Gujarat', 'India'],
              priceRange: '₹₹',
              sameAs: ['https://www.indiamart.com/sangamenterprise-49490383/'],
              founded: '2010',
              numberOfEmployees: '50+',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Sales & Inquiries',
                telephone: '+91-9974880864',
                email: 'info@sangamenterprise.in',
              },
              knowsAbout: [
                'Pump Erection',
                'Pump Commissioning',
                'Turbine Runner Machining',
                'Turbine Runner Assembly',
                'CNC Machining',
                'Grinding Works',
                'Balancing Services',
                'Turbine Fitment',
                'Sand Blasting',
                'Precision Engineering',
                'Painting Services',
                'Packaging Services',
              ],
            }),
          }}
        />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Sangam Enterprise',
              url: 'https://sangam-enterprise.in',
              logo: 'https://sangam-enterprise.in/favicon.jpg',
              description: 'Industrial services and precision engineering services',
              sameAs: ['https://www.indiamart.com/sangamenterprise-49490383/'],
              foundingDate: '2010',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-9974880864',
                contactType: 'Customer Service',
              },
            }),
          }}
        />
      </head>
      <body className={`${manrope.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
