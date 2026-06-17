import { motion } from 'framer-motion'

const projects = [
  { name: 'Project A', desc: 'A short teaser description showcasing gameplay.' },
  { name: 'Project B', desc: 'Experimental visuals and strong UX polish.' },
  { name: 'Project C', desc: 'Multiplayer prototype with scalable architecture.' }
]

export default function Projects() {
  return (
    <div id="projects">
      <h2 className="text-2xl mb-6">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article key={p.name} className="glass p-6 rounded-xl" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <h3 className="font-semibold mb-2">{p.name}</h3>
            <p className="text-sm text-slate-300">{p.desc}</p>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
