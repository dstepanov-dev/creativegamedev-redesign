"use client"
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative z-10 w-full max-w-md glass p-6 rounded-2xl">
        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <label className="block text-sm text-slate-300">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded-md bg-transparent border border-white/6 mb-3" />
            <label className="block text-sm text-slate-300">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 rounded-md bg-transparent border border-white/6 mb-4" />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-md">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-md bg-gradient-to-r from-accent-1 to-accent-2 text-black">Send</button>
            </div>
          </form>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <h3 className="text-lg font-semibold mb-2">Successfully Sent</h3>
            <p className="text-slate-300 mb-4">Thank you — we'll be in touch shortly.</p>
            <div className="flex justify-center">
              <button onClick={() => { setSent(false); onClose(); }} className="px-4 py-2 rounded-md bg-accent-1 text-black">Done</button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
