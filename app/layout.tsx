import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Grand Junction Truck Repair — 24/7 Roadside Service',
  description: '24/7 Commercial truck & trailer roadside repair in Grand Junction, CO. Fast, professional service from a certified diesel mechanic.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
