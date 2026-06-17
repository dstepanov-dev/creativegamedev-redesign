import { motion } from 'framer-motion'

export default function Services() {
  const items = [
    { title: 'Game Development', desc: 'Unity, Unreal, custom engines — full-cycle development' },
    { title: 'Creative Direction', desc: 'Concept, art direction, prototype to polish' },
    { title: 'Live Ops & Support', desc: 'CI/CD, analytics, server tooling (static-ready frontends)' }
  ]
  return (
    <div id="services">
      <h2 className="text-2xl mb-6">Game Dev Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <motion.div key={i} className="glass p-6 rounded-xl" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <h3 className="font-semibold mb-2">{it.title}</h3>
            <p className="text-sm text-slate-300">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
