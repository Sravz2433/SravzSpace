"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Mascot } from "./Mascot";
import { Magnetic, Sweep, useFinePointer } from "./ui";
import { collaborations } from "@/data/collaborations";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { site } from "@/data/site";

const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const wrap = useRef<HTMLElement>(null);
  const spot = useRef<HTMLDivElement>(null);

  // Cursor spotlight (no re-renders; CSS variables only)
  useEffect(() => {
    const el = wrap.current;
    const s = spot.current;
    if (!el || !s || !fine || reduce) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        s.style.setProperty("--mx", `${e.clientX - r.left}px`);
        s.style.setProperty("--my", `${e.clientY - r.top}px`);
        s.style.opacity = "1";
      });
    };
    const onLeave = () => (s.style.opacity = "0");
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [fine, reduce]);

  const activeCollabs = collaborations.filter((c) => c.kind === "active").length;
  const pills = [
    { href: "#publications", n: pad(publications.length), label: "Publications" },
    { href: "#research", n: pad(activeCollabs), label: "Active Collaborations" },
    { href: "#projects", n: pad(projects.length), label: "Research & Projects" },
  ];

  const enter = (i: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 36 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 2.1 + i * 0.12, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] } };

  return (
    <section ref={wrap} id="hero" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-14">
      {/* animated gradient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-[10%] top-[-10%] h-[60vmax] w-[60vmax] animate-drift rounded-full bg-vermilion/20 blur-[120px]" />
        <div className="absolute -right-[15%] bottom-[-20%] h-[55vmax] w-[55vmax] animate-drift-slow rounded-full bg-electric/[0.14] blur-[130px]" />
        <div ref={spot} className="absolute inset-0 opacity-0 transition-opacity duration-500" style={{ background: "radial-gradient(520px circle at var(--mx,50%) var(--my,30%), rgba(242,169,59,0.14), transparent 60%)" }} />
        <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0V56" fill="none" stroke="#F4EEE5" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 lg:grid-cols-[1.45fr_0.55fr]">
        <div>
          <motion.p {...enter(0)} className="label mb-6 flex flex-wrap items-center gap-3">
            <span className="text-electric">Research portfolio</span>
            <span className="h-px w-10 bg-vermilion" aria-hidden="true" />
            <span>{site.descriptor.join(" · ")}</span>
          </motion.p>

          <motion.h1 id="hero-title" {...enter(1)} className="font-serif font-medium uppercase leading-[0.86] tracking-tight text-ivory" style={{ fontSize: "clamp(2.7rem, 9.2vw, 8.6rem)" }}>
            Sravya
            <br />
            Sri <span className="text-vermilion">Mallampalli</span>
          </motion.h1>

          <motion.p {...enter(2)} className="mt-8 font-serif text-3xl leading-tight text-ivory sm:text-5xl">
            Understanding biological{" "}
            <Sweep className="italic text-electric">complexity.</Sweep>
          </motion.p>
          <motion.p {...enter(3)} className="mt-2 font-serif text-xl italic text-mute sm:text-2xl">
            One computational question at a time.
          </motion.p>

          <motion.p {...enter(4)} className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            I explore the intersection of computational biology, machine learning, genomics, and network science to develop computational approaches for understanding complex biological systems.
          </motion.p>

          <motion.div {...enter(5)} className="mt-9 flex flex-wrap gap-4">
            <Magnetic>
              <a href="#research" className="group inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-ivory transition hover:bg-electric hover:text-obsidian">
                Explore Research <ArrowDown size={15} className="transition group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#publications" className="group inline-flex items-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-ivory transition hover:border-electric hover:text-electric">
                View Publications <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul {...enter(6)} className="mt-10 flex flex-wrap gap-3" aria-label="Quick links">
            {pills.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-charcoal/70 px-4 py-2 text-sm text-ivory backdrop-blur transition hover:border-electric/70">
                  <span className="font-mono text-xs text-electric">{p.n}</span>
                  {p.label}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Mascot + orbit */}
        <motion.div {...enter(3)} className="relative mx-auto hidden aspect-square w-full max-w-[340px] lg:block" aria-hidden="true">
          <svg viewBox="0 0 340 340" className="absolute inset-0 h-full w-full">
            <circle cx="170" cy="170" r="160" fill="none" stroke="#F4EEE5" strokeOpacity="0.1" strokeDasharray="2 8" />
            <circle cx="170" cy="170" r="120" fill="none" stroke="#D94E34" strokeOpacity="0.35" />
            {[[170, 10], [330, 170], [70, 295], [40, 110]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i % 2 ? 4 : 6} fill={i % 2 ? "#D94E34" : "#F2A93B"} />
            ))}
            <path d="M170 10 L330 170 M330 170 L70 295 M70 295 L40 110 M40 110 L170 10" stroke="#F4EEE5" strokeOpacity="0.12" fill="none" />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <Mascot size={230} mood="wave" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-mute sm:flex" aria-hidden="true">
        Scroll <span className="h-8 w-px bg-gradient-to-b from-electric to-transparent" />
      </div>
    </section>
  );
}
