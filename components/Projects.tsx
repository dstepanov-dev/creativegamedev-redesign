import { PROJECTS, type Project } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/Reveal";

const GRADIENT: Record<Project["accent"], string> = {
  brand: "from-brand/30 via-brand/5",
  violet: "from-violet/30 via-violet/5",
  azure: "from-azure/30 via-azure/5",
  emerald: "from-emerald/30 via-emerald/5",
  rose: "from-rose/30 via-rose/5",
};
const DOT: Record<Project["accent"], string> = {
  brand: "bg-brand",
  violet: "bg-violet",
  azure: "bg-azure",
  emerald: "bg-emerald",
  rose: "bg-rose",
};

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-shell">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects we're proud"
          highlight="to ship"
          description="A glimpse of the worlds we've built across genres and platforms — each one full-cycle, from concept to launch."
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <StaggerItem key={p.title}>
              <article className="group relative h-full overflow-hidden rounded-2xl glass transition-transform duration-300 hover:-translate-y-1.5">
                {/* Cover — real game art sourced from creativegamedev.com */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} — ${p.genre}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Accent wash + grid keep covers cohesive with the design system. */}
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${GRADIENT[p.accent]} to-transparent opacity-60 mix-blend-multiply`} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base-950/80 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-grid-lines [background-size:32px_32px] opacity-20" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-base-950/55 px-2.5 py-1 text-[0.7rem] font-medium text-slate-100 backdrop-blur-md">
                    <span className={`h-1.5 w-1.5 rounded-full ${DOT[p.accent]}`} />
                    {p.genre}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{p.platform}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors group-hover:border-white/25 group-hover:text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M7 17 L17 7 M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-8 text-center text-xs text-slate-500">
          Project titles shown are representative of our genre and platform expertise.
        </p>
      </div>
    </section>
  );
}
