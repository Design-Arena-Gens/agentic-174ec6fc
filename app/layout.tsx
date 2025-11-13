import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gautham Krishna | Developer & Data Scientist',
  description: 'Portfolio of Gautham Krishna - Student at IIT Madras pursuing Programming and Data Science with CGPA 9.38',
  keywords: 'Gautham Krishna, Developer, Data Science, Machine Learning, IIT Madras, Portfolio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
