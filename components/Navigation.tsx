"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { id: "publications", label: "Publications" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "articles", label: "Writing" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div className="absolute inset-x-0 top-0 h-[2px] origin-left bg-electric" style={{ scaleX: progress }} aria-hidden="true" />
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between border-b border-white/5 bg-obsidian/70 px-5 backdrop-blur-md sm:px-8 lg:px-14">
        <Link href="/" className="group flex items-center gap-2 font-mono text-sm tracking-widest text-ivory" aria-label="SravzSpace — home">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-vermilion font-serif text-base italic text-vermilion transition group-hover:bg-vermilion group-hover:text-ivory">S</span>
          <span className="font-serif text-xl tracking-normal">
            Sravz<span className="italic text-vermilion">Space</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 xl:flex">
          {links.map((l) => (
            <li key={l.id}>
              <Link
                href={`/#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative py-2 text-sm transition-colors hover:text-electric ${active === l.id ? "text-electric" : "text-mute"}`}
              >
                {l.label}
                {active === l.id && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-0 right-0 h-px bg-electric" />}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="rounded-full border border-white/15 p-2 text-ivory xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-obsidian px-6 py-10 xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <ul className="space-y-1">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={`/#${l.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-white/5 py-4 font-serif text-4xl text-ivory hover:text-vermilion">
                    <span className="font-mono text-xs text-electric">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
