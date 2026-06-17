import { ENGINES, TECH_STACK } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

export function Technology() {
  return (
    <section id="technology" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-shell">
        <SectionHeading
          eyebrow="Technology"
          title="Cutting-edge development"
          highlight="technologies"
          description="Industry-standard engines and tools, wielded by specialists who know how to push them."
        />

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-3 lg:grid-cols-4">
          {TECH_STACK.map((tech) => (
            <StaggerItem key={tech.name}>
              <div className="group flex h-full flex-col gap-1 bg-base-900/50 px-6 py-7 backdrop-blur-sm transition-colors hover:bg-white/[0.06]">
                <span className="font-display text-lg font-semibold text-white transition-colors group-hover:text-brand">
                  {tech.name}
                </span>
                <span className="text-xs text-slate-400">{tech.role}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Engine showcase — real editor screenshots from the source site. */}
        <Reveal className="mt-6">
          <div className="grid gap-5 md:grid-cols-2">
            {ENGINES.map((engine) => (
              <article
                key={engine.name}
                className="group relative overflow-hidden rounded-2xl glass"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={engine.image}
                    alt={`${engine.name} editor`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {engine.name}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-300">
                    {engine.blurb}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
