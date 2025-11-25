import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FitForce Gym - Transform Your Body & Mind',
  description: 'Premium fitness center offering state-of-the-art equipment, expert personal training, group classes, and nutrition coaching to help you achieve your fitness goals.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
