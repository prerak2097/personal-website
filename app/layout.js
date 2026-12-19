import { Share_Tech_Mono } from 'next/font/google'
import './globals.css'

const shareTechMono = Share_Tech_Mono({ subsets: ['latin'], weight: '400' })

export const metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000'
  ),
  title: 'Prerak Patel',
  description: 'Engineering notes by Prerak Patel.',
  openGraph: {
    title: 'Prerak Patel',
    description: 'Engineering notes by Prerak Patel.',
    siteName: 'Prerak Patel',
    images: ['/images/profile-v4.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={shareTechMono.className}>{children}</body>
    </html>
  )
}
