import { Share_Tech_Mono } from 'next/font/google'
import './globals.css'

const shareTechMono = Share_Tech_Mono({ subsets: ['latin'], weight: '400' })

export const metadata = {
  title: 'Prerak Patel',
  description: 'Beyond a CV',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={shareTechMono.className}>{children}</body>
    </html>
  )
}
