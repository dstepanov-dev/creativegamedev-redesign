import { motion } from 'framer-motion'

export default function Stack() {
  const tech = ['Unity', 'Unreal', 'Three.js', 'TypeScript', 'Node.js', 'Docker']
  return (
    <div id="stack">
      <h2 className="text-2xl mb-6">Technology Stack</h2>
      <motion.div className="flex flex-wrap gap-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        {tech.map((t) => (
          <div key={t} className="glass px-3 py-2 rounded-lg text-sm">{t}</div>
        ))}
      </motion.div>
    </div>
  )
}
