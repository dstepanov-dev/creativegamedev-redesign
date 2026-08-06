"use client";

import { motion } from "framer-motion";
import { SITE, STATS } from "@/lib/content";
import { useModal } from "@/components/ModalContext";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const { openModal } = useModal();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-32 pb-20 sm:pt-36"
    >
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.span variants={item} className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              Full-cycle game development studio
            </motion.span>

            <motion.h1
              variants={item}
              className="heading mt-6 text-balance text-4xl leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              We craft games that{" "}
              <span className="text-creative">captivate players</span> worldwide.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {SITE.heroLead} {SITE.heroBody}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <button type="button" onClick={openModal} className="btn-primary">
                Contact Us
              </button>
              <a href="#projects" className="btn-ghost">
                View our work
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-12 grid max-w-lg grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4"
            >
              {STATS.map((s) => (
                <div key={s.label} className="bg-base-900/40 px-4 py-4 backdrop-blur-sm">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold text-white">
                    {s.value}
                  </dd>
                  <p className="mt-1 text-xs text-slate-400">{s.label}</p>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Visual. In the stacked md–lg layout (tablets in landscape) it sits
              under the copy and spans the full container width, rather than
              being capped at max-w-md and leaving dead space beside the stats
              bar. It only becomes a square, width-capped panel once the grid
              splits into two columns at lg. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden aspect-[16/10] w-full md:block lg:mx-auto lg:aspect-square lg:max-w-md"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Real hero imagery (from creativegamedev.com) framed in glass + ambient glow. */
function HeroVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Framed real image */}
      <div className="absolute inset-2 animate-float overflow-hidden rounded-[2rem] glass shadow-glow">
        <img
          src="/img/3.jpg"
          alt="Next-gen game controllers lit in neon"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        {/* Tint to seat the image on the mid-tone palette */}
        <div className="absolute inset-0 bg-gradient-to-t from-base-950/70 via-base-950/10 to-violet/15 mix-blend-multiply" />
        <div className="absolute inset-0 bg-grid-lines [background-size:40px_40px] opacity-15" />
      </div>
      {/* Minimalist vector bounding box accent */}
      <div className="pointer-events-none absolute inset-0 rounded-[2.4rem] border border-white/10 [mask-image:linear-gradient(135deg,#000,transparent_70%)]" />

      {/* Floating accent chips */}
      <div className="absolute left-2 top-10 animate-float rounded-xl glass px-3 py-2 text-xs text-slate-100 [animation-delay:0.5s]">
        Unity · Unreal
      </div>
      <div className="absolute bottom-12 right-0 animate-float rounded-xl glass px-3 py-2 text-xs text-slate-100 [animation-delay:2.5s]">
        2D · 3D · VFX
      </div>
      <div className="absolute -bottom-2 left-12 h-2 w-2 rounded-full bg-azure shadow-[0_0_20px_4px_rgba(64,171,245,0.7)]" />
    </div>
  );
}
