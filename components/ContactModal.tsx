"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT } from "@/lib/content";
import { useModal } from "@/components/ModalContext";

type Status = "idle" | "sending" | "sent";

export function ContactModal() {
  const { isOpen, closeModal } = useModal();
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  // Close on Escape; lock background scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeModal]);

  // Reset back to the form a moment after the modal fully closes.
  useEffect(() => {
    if (isOpen) return;
    const t = setTimeout(() => setStatus("idle"), 300);
    return () => clearTimeout(t);
  }, [isOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    // Simulated client-side submission — no network/server (static export safe).
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          // The overlay itself scrolls: when the dialog is taller than the
          // viewport (phones in landscape) it can be reached rather than being
          // cropped off the top and bottom by the centring.
          className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop — fixed so it keeps covering the page while the overlay scrolls. */}
          <div
            className="fixed inset-0 bg-base-950/70 backdrop-blur-md"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* `min-h-full` + flex centres the dialog when it fits and falls back
              to top-aligned scrolling when it doesn't. */}
          <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
            {/* Dialog */}
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl glass-strong p-7 shadow-glass sm:p-8 short:max-w-3xl short:p-6"
            >
              {/* Ambient accent glow inside the modal */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-violet/20 blur-3xl" />

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close contact form"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <SuccessView key="success" onClose={closeModal} />
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="relative"
                  >
                    <h3
                      id="contact-modal-title"
                      className="heading pr-12 text-2xl short:text-xl"
                    >
                      Let's build your game
                    </h3>
                    {/* Hidden in landscape, where every line of height counts. */}
                    <p className="mt-2 text-sm text-slate-400 short:hidden">
                      Tell us about your project and we'll get back within one
                      business day.
                    </p>

                    {/* One column in portrait; two side-by-side in landscape so the
                        whole form fits the short viewport. */}
                    <form
                      onSubmit={handleSubmit}
                      className="mt-6 grid gap-4 short:mt-4 short:grid-cols-2 short:gap-x-5 short:gap-y-3"
                    >
                      <Field label="Name" htmlFor="name">
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Ada Lovelace"
                          className={inputClass}
                        />
                      </Field>

                      <Field label="Email" htmlFor="email">
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@studio.com"
                          className={inputClass}
                        />
                      </Field>

                      <Field label="About your project" htmlFor="message" className="short:col-span-2">
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          placeholder="Genre, platforms, scope, timeline…"
                          className={`${inputClass} resize-none short:h-[4.5rem]`}
                        />
                      </Field>

                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 short:col-span-2"
                      >
                        {status === "sending" ? (
                          <>
                            <Spinner /> Sending…
                          </>
                        ) : (
                          "Send message"
                        )}
                      </button>
                    </form>

                    <p className="mt-5 text-center text-xs text-slate-500 short:mt-3">
                      Or email us at{" "}
                      <a href={`mailto:${CONTACT.email}`} className="text-brand hover:underline">
                        {CONTACT.email}
                      </a>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-base-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-brand/60 focus:bg-base-950/70";

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center py-8 text-center"
    >
      <motion.span
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.08, type: "spring", stiffness: 220, damping: 14 }}
        className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand to-emerald text-base-950 shadow-[0_0_40px_-6px_rgba(78,174,96,0.7)]"
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12.5 L10 17.5 L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.span>

      <h3 className="heading mt-6 text-2xl">Successfully sent</h3>
      <p className="mt-2 max-w-xs text-sm text-slate-400">
        Thank you for reaching out — our team will be in touch shortly. Let's make
        something exceptional together.
      </p>

      <button type="button" onClick={onClose} className="btn-ghost mt-7">
        Close
      </button>
    </motion.div>
  );
}
