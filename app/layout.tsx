
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ArenlaOne - Automatización IA y Marketing SaaS',
  description: 'Transformamos tu negocio con automatización inteligente, chatbots IA, gestión de redes sociales y análisis de datos. Aumenta tu productividad y optimiza tus procesos.',
  openGraph: {
    title: 'ArenlaOne - Automatización IA y Marketing SaaS',
    description: 'Transformamos tu negocio con automatización inteligente, chatbots IA, gestión de redes sociales y análisis de datos.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArenlaOne - Automatización IA y Marketing SaaS',
    description: 'Transformamos tu negocio con automatización inteligente, chatbots IA, gestión de redes sociales y análisis de datos.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>
        <div className="min-h-screen bg-[#0f0624]">
          {children}
        </div>
      </body>
    </html>
  )
}
