import './globals.css'
import type { ReactNode } from 'react'
import Header from '../components/Header'

export const metadata = {
  title: 'Creative Game Dev',
  description: 'Premium game development studio — creative and performant'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen bg-bg text-slate-100">{children}</main>
      </body>
    </html>
  )
}
