import type { Metadata } from 'next'
import { Providers } from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Web3 Analytics Socialized',
  description: 'Turn web analytics into shareable, actionable, and community-driven insights on Base.',
  openGraph: {
    title: 'Web3 Analytics Socialized',
    description: 'Turn web analytics into shareable, actionable, and community-driven insights on Base.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
