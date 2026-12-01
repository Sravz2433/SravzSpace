"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mascot } from "./Mascot";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "draft" | "sent" | "error";

const fields = [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
  { name: "affiliation", label: "Institutional affiliation", type: "text", required: false, autoComplete: "organization" },
  { name: "email", label: "Professional email", type: "email", required: true, autoComplete: "email" },
  { name: "interests", label: "Research interests", type: "text", required: false, autoComplete: "off" },
  { name: "proposal", label: "Proposed collaboration", type: "text", required: false, autoComplete: "off" },
] as const;

export function CollaborationDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  // Lock scroll, focus management, Escape, simple focus trap
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const els = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        );
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prev?.focus?.();
    };
  }, [open, onClose]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;

    if (site.contactEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        setStatus(res.ok ? "sent" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }

    // No backend configured: open an email draft. Nothing is sent from the site.
    const subject = `Collaboration inquiry from ${data.name}`;
    const body = [
      `Name: ${data.name}`,
      `Affiliation: ${data.affiliation || "-"}`,
      `Email: ${data.email}`,
      `Research interests: ${data.interests || "-"}`,
      `Proposed collaboration: ${data.proposal || "-"}`,
      "",
      data.message || "",
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("draft");
  }

  const close = () => {
    setStatus("idle");
    onClose();
  };

  const inputCls =
    "w-full rounded-md border border-white/10 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-mute/60 transition focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="absolute right-0 top-0 flex h-full w-full max-w-[520px] flex-col overflow-y-auto border-l border-white/10 bg-charcoal"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6 sm:p-8">
              <div>
                <p className="label text-electric">Collaboration inquiry</p>
                <h2 id="drawer-title" className="mt-2 font-serif text-4xl leading-none sm:text-5xl">
                  Pitch a <span className="italic text-vermilion">collaboration</span>
                </h2>
              </div>
              <button
                onClick={close}
                aria-label="Close collaboration drawer"
                className="rounded-full border border-white/15 p-2 text-mute transition hover:border-electric hover:text-electric"
              >
                <X size={18} />
              </button>
            </div>

            {status === "draft" || status === "sent" ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
                <Mascot size={150} mood={status === "sent" ? "proud" : "wave"} />
                <h3 className="font-serif text-3xl">{status === "sent" ? "Message delivered" : "Email draft opened"}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-mute">
                  {status === "sent"
                    ? "Your message was accepted by the contact service."
                    : "Your mail app should now show a draft. Nothing has been sent from this site — press Send in your mail app to deliver it."}
                </p>
                <button onClick={close} className="rounded-full border border-electric px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-electric transition hover:bg-electric hover:text-obsidian">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                {!site.emailVerified && !site.contactEndpoint && (
                  <p className="rounded-md border border-dashed border-electric/50 p-3 text-xs leading-relaxed text-electric">
                    The recipient email is still a placeholder. Set it in <code>data/site.ts</code> before going live.
                  </p>
                )}
                {fields.map((f, i) => (
                  <label key={f.name} className="block">
                    <span className="label mb-2 block">
                      {f.label}
                      {f.required && <span className="text-vermilion"> *</span>}
                    </span>
                    <input
                      ref={i === 0 ? firstRef : undefined}
                      name={f.name}
                      type={f.type}
                      required={f.required}
                      autoComplete={f.autoComplete}
                      className={inputCls}
                    />
                  </label>
                ))}
                <label className="block">
                  <span className="label mb-2 block">
                    Message<span className="text-vermilion"> *</span>
                  </span>
                  <textarea name="message" required rows={5} className={`${inputCls} resize-y`} />
                </label>

                {status === "error" && (
                  <p role="alert" className="text-sm text-vermilion">
                    The contact service could not be reached. Please email directly instead.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-vermilion px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-ivory transition hover:bg-electric hover:text-obsidian disabled:opacity-60"
                >
                  <Send size={15} />
                  {site.contactEndpoint ? (status === "sending" ? "Sending…" : "Send message") : "Open email draft"}
                </button>
                {!site.contactEndpoint && (
                  <p className="text-center text-xs text-mute">This opens a draft in your mail app. Nothing is sent from the website itself.</p>
                )}
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
