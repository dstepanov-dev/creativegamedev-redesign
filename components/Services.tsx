import { SERVICES, type Service } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/Reveal";

const ACCENT: Record<Service["accent"], { ring: string; glow: string; text: string }> = {
  brand: { ring: "group-hover:border-brand/40", glow: "bg-brand/20", text: "text-brand" },
  violet: { ring: "group-hover:border-violet/40", glow: "bg-violet/20", text: "text-violet" },
  azure: { ring: "group-hover:border-azure/40", glow: "bg-azure/20", text: "text-azure" },
  emerald: {
    ring: "group-hover:border-emerald/40",
    glow: "bg-emerald/20",
    text: "text-emerald",
  },
};

function ServiceIcon({ accent }: { accent: Service["accent"] }) {
  return (
    <span
      className={`grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 ${ACCENT[accent].text}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 L20.5 7.5 V16.5 L12 21 L3.5 16.5 V7.5 Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 3 V21 M3.5 7.5 L20.5 16.5 M20.5 7.5 L3.5 16.5" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </svg>
    </span>
  );
}

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="What we do"
          title="Game development services"
          highlight="built end to end"
          description="A complete creative and technical team under one roof — so every part of your title is crafted to the same exacting standard."
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <StaggerItem key={s.title}>
              <article
                className={`group relative h-full overflow-hidden rounded-2xl glass p-6 transition-colors ${ACCENT[s.accent].ring}`}
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full ${ACCENT[s.accent].glow} blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <ServiceIcon accent={s.accent} />
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {s.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
