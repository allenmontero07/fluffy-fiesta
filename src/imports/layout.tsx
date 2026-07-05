import type { Metadata } from 'next'
import { Inter, Sora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })

export const metadata: Metadata = {
  title: 'ScholarBelize — Belize Scholarship Hub',
  description: 'Find and apply for scholarships in Belize',
} 

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable} font-sans`} style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}