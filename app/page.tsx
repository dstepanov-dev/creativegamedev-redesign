import Hero from '../components/Hero'
import Services from '../components/Services'
import Stack from '../components/Stack'
import Projects from '../components/Projects'
import About from '../components/About'
import ContactModal from '../components/ContactModal'
import { useState } from 'react'

export default function Home() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Hero onContact={() => setOpen(true)} />
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <Services />
      </section>
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <Stack />
      </section>
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <Projects />
      </section>
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <About />
      </section>
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
