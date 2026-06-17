"use client"
import { motion } from 'framer-motion'

export default function Hero({ onContact }: { onContact?: () => void }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-40">
      <div className="absolute -left-40 -top-32 w-96 h-96 bg-gradient-to-tr from-[var(--accent-1)] to-[var(--accent-2)] rounded-full ambient-sphere" />
      <div className="absolute right-[-10%] top-20 w-72 h-72 bg-gradient-to-br from-[var(--accent-3)] to-[var(--accent-2)] rounded-full ambient-sphere" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-6" style={{ fontFamily: 'Rajdhani, Orbitron, sans-serif' }}>
            We build premium games and creative interactive experiences.
          </h1>
          <p className="max-w-2xl text-lg text-slate-300 mb-8">A boutique studio blending gameplay, art, and engineering to craft standout interactive products.</p>
          <div className="flex gap-4">
            <button onClick={onContact} className="px-6 py-3 rounded-lg bg-gradient-to-r from-accent-1 to-accent-2 text-black font-semibold">Contact Us</button>
            <a href="#projects" className="px-6 py-3 rounded-lg border border-white/6 glass text-sm">View Projects</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
