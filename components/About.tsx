import { motion } from 'framer-motion'

export default function About() {
  return (
    <div id="about">
      <h2 className="text-2xl mb-6">About</h2>
      <motion.div className="glass p-6 rounded-xl" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}>
        <p className="text-slate-300">We are a small team of designers, engineers, and producers crafting meaningful game experiences and interactive products.</p>
      </motion.div>
    </div>
  )
}
