import type { Metadata, Viewport } from 'next'
import { Noto_Sans } from 'next/font/google'
import './globals.css'

const noto = Noto_Sans({ subsets: ['latin'], variable: '--font-noto' })

export const metadata: Metadata = {
  title: 'Hello Qubits',
  description:
    'A two-qubit quantum computing puzzle game, with an interactive Hello Quantum tutorial on taking your first steps into quantum computation.',
}

export const viewport: Viewport = {
  themeColor: '#4d4d9e',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={noto.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
