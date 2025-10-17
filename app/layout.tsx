import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.sidelink.ar'),
  title: {
    default: 'Sidelink — Internet empresarial, videovigilancia y soporte IT',
    template: '%s | Sidelink'
  },
  description: 'Internet de alta velocidad, cámaras IP y soporte técnico profesional para tu empresa. Instalación en 48hs, sin letra chica, atención real.',
  keywords: ['Sidelink', 'conectividad', 'internet empresarial', 'videovigilancia', 'soporte técnico', 'IT', 'Argentina'],
  openGraph: {
    title: 'Sidelink — Internet empresarial, videovigilancia y soporte IT',
    description: 'Internet de alta velocidad, cámaras IP y soporte técnico profesional. Instalación en 48hs.',
    url: 'https://www.sidelink.ar',
    siteName: 'Sidelink',
  images: [{ url: '/og.svg', width: 1200, height: 630 }],
    locale: 'es_AR',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sidelink — Internet empresarial, videovigilancia y soporte IT',
    description: 'Internet de alta velocidad, cámaras IP y soporte técnico profesional. Instalación en 48hs.',
  images: ['/og.svg']
  },
  icons: {
    icon: '/SIDELINK-favicon.ico',
    shortcut: '/SIDELINK-favicon.ico',
    apple: '/SIDELINK-favicon.ico'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen antialiased bg-white text-neutral-900">
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        {children}
      </body>
    </html>
  )
}
