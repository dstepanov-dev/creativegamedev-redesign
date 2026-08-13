"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { useModal } from "@/components/ModalContext";

const HIGHLIGHTS = [
  "Senior-led teams across engineering, art and design",
  "Transparent milestones with playable builds at every stage",
  "Battle-tested in 2D, 3D, multiplayer and live-ops",
] as const;

export function About() {
  const { openModal } = useModal();

  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <span className="eyebrow">About the studio</span>
            <h2 className="heading mt-5 text-balance text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              More than a game studio —{" "}
              <span className="text-creative">your creative allies.</span>
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400">
              We deliver full-cycle solutions from initial concept to polished
              release. Whether you need a complete team to build your vision from
              scratch or specialists to strengthen your pipeline, we bring the
              craft, the technology and the passion to ship games players love.
            </p>

            <ul className="mt-7 space-y-3">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald/15 text-emerald">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12.5 L10 17 L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <button type="button" onClick={openModal} className="btn-primary mt-9">
              Start a project
            </button>
          </Reveal>

          {/* Stats panel */}
          <Reveal direction="left" className="relative">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-2xl glass p-6"
                >
                  <p className="font-display text-3xl font-bold text-creative sm:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-400">{s.label}</p>
                </motion.div>
              ))}
            </div>
            {/* Bleeds past the panel on purpose; <main> clips it horizontally
                so it can never widen the document. */}
            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-violet/10 blur-3xl sm:-inset-6" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
