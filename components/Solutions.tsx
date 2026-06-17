import { PLATFORMS, PHASES, type Platform } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

function PlatformIcon({ icon }: { icon: Platform["icon"] }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none" } as const;
  if (icon === "mobile") {
    return (
      <svg {...common} aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === "pc") {
    return (
      <svg {...common} aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden="true">
      <path
        d="M7 8h10a4 4 0 0 1 4 4.2l-.5 4A2.6 2.6 0 0 1 16 18l-1.4-1.6h-5.2L8 18a2.6 2.6 0 0 1-4.5-1.8L3 12.2A4 4 0 0 1 7 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.5 12v2M6.5 13h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16" cy="12" r="1" fill="currentColor" />
      <circle cx="17.5" cy="13.6" r="1" fill="currentColor" />
    </svg>
  );
}

export function Solutions() {
  return (
    <section id="solutions" className="relative scroll-mt-24 py-24 sm:py-32">
      {/* Soft divider line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-shell">
        <SectionHeading
          eyebrow="Creative solutions"
          title="Cross-platform game development"
          highlight="for every screen"
          description="One codebase philosophy, three battle-tested release pipelines — we ship where your players are."
        />

        <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-3">
          {PLATFORMS.map((p) => (
            <StaggerItem key={p.title}>
              <article className="group h-full rounded-2xl glass p-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-azure">
                  <PlatformIcon icon={p.icon} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{p.blurb}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Full-cycle process timeline */}
        <Reveal className="mt-20">
          <h3 className="heading text-center text-xl sm:text-2xl">
            Our full-cycle process
          </h3>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase) => (
            <StaggerItem key={phase.step}>
              <article className="relative h-full rounded-2xl glass p-6">
                <span className="font-display text-3xl font-bold text-creative">
                  {phase.step}
                </span>
                <h4 className="mt-3 font-display text-base font-semibold text-white">
                  {phase.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {phase.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
