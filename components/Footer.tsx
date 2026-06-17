import { CONTACT, NAV_LINKS, SITE } from "@/lib/content";
import { Logo } from "@/components/Logo";

const SOCIAL = [
  { label: "X / Twitter", href: "#", d: "M4 4l16 16M20 4L4 20" },
  { label: "Discord", href: "#", d: "M7 8c4-2 6-2 10 0M8 18c3 1.5 5 1.5 8 0" },
  { label: "LinkedIn", href: "#", d: "M6 9v8M6 5v.01M11 17v-5a2 2 0 0 1 4 0v5M11 12v5" },
  { label: "YouTube", href: "#", d: "M3 8h18v8H3zM10 10l5 2-5 2z" },
] as const;

export function Footer() {
  return (
    <footer className="relative scroll-mt-24 overflow-hidden pt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Decorative real character art from the source site. */}
      <img
        src="/img/footer-top-bg.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-6 bottom-6 hidden w-56 select-none opacity-25 [mask-image:linear-gradient(to_top,transparent,#000_55%)] lg:block xl:w-64"
      />

      <div className="section-shell pb-10">
        {/* Contact band */}
        <div id="contact" className="grid gap-10 pb-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE.tagline} A full-cycle studio crafting innovative 2D and 3D
              experiences from concept to release.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d={s.d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                Navigate
              </h4>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                Get in touch
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-white">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="transition-colors hover:text-white">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="text-slate-500">{CONTACT.address}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Creative Game Dev Studio. All rights reserved.</p>
          <p>Crafted with passion for players worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
