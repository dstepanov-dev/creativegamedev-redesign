"use client"
import Image from 'next/image'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-6">
      <div className="max-w-6xl mx-auto glass rounded-xl backdrop-blur-xs border border-white/6 flex items-center justify-between p-3">
        <div className="flex items-center gap-4">
          <Image src="/logo.svg" alt="logo" width={160} height={40} />
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-200">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#stack" className="hover:underline">Technology</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#about" className="hover:underline">About</a>
        </nav>
        <div className="ml-4">
          <button onClick={() => setOpen(true)} className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-1 to-accent-2 text-black font-semibold">
            Contact Us
          </button>
        </div>
      </div>
    </header>
  )
}
