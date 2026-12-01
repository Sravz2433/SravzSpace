"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Handshake } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCollab } from "./CollabContext";
import { Mascot } from "./Mascot";
import { Editable, Magnetic, PulseDot, Reveal, Section, SectionHeading } from "./ui";
import { collaborations, researchItems, statusMeta, type ResearchItem } from "@/data/collaborations";
import type { Phase } from "@/data/projects";
import { site } from "@/data/site";

const phases: { id: "all" | Phase; label: string }[] = [
  { id: "all", label: "All" },
  { id: "completed", label: "Completed" },
  { id: "ongoing", label: "Ongoing" },
  { id: "proposed", label: "Proposed" },
];

const phaseOrder: Phase[] = ["proposed", "ongoing", "completed"];

function PhaseTrack({ phase }: { phase: Phase }) {
  const idx = phaseOrder.indexOf(phase);
  return (
    <ol className="flex items-center gap-1.5" aria-label={`Phase: ${phase}`}>
      {phaseOrder.map((p, i) => (
        <li key={p} className="flex items-center gap-1.5">
          <span className={`font-mono text-[0.62rem] uppercase tracking-widest ${i === idx ? "text-electric" : "text-mute/50"}`}>{p}</span>
          {i < phaseOrder.length - 1 && <span className={`h-px w-4 ${i < idx ? "bg-electric" : "bg-white/15"}`} aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

function StatusBadge({ item }: { item: ResearchItem }) {
  const s = statusMeta[item.status];
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/[0.07] px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-electric">
      {item.status === "seeking" ? <span aria-hidden="true">{s.glyph}</span> : <PulseDot />}
      {s.label}
    </span>
  );
}

function ResearchCard({ item, i }: { item: ResearchItem; i: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: i * 0.04 }}
      className={`group relative overflow-hidden rounded-sm border border-white/10 bg-charcoal p-6 transition-colors hover:border-electric/60 sm:p-8 ${i === 0 ? "lg:col-span-2" : ""}`}
    >
      <span className="absolute left-0 top-0 h-full w-0.5 bg-vermilion transition-all group-hover:w-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusBadge item={item} />
        <PhaseTrack phase={item.phase} />
      </div>
      <h3 className="mt-5 font-serif text-2xl font-medium leading-tight sm:text-3xl">{item.title}</h3>

      <div className="mt-5 grid gap-6 text-sm leading-relaxed text-ivory/85 sm:grid-cols-2">
        <div>
          <p className="label text-vermilion">Scientific problem</p>
          <p className="mt-1.5">{item.problem}</p>
        </div>
        <div>
          <p className="label text-vermilion">Current progress</p>
          <p className="mt-1.5"><Editable text={item.progress} /></p>
        </div>
        <div className="sm:col-span-2">
          <p className="label text-vermilion">Objectives</p>
          <ul className="mt-1.5 space-y-1">
            {item.objectives.map((o) => (
              <li key={o} className="flex gap-2"><span className="text-electric" aria-hidden="true">→</span><span><Editable text={o} /></span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {item.methods.map((m) => (
          <span key={m} className="rounded-sm bg-obsidian px-2.5 py-1 font-mono text-[0.66rem] text-electric">{m}</span>
        ))}
        {item.domains.map((d) => (
          <span key={d} className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-wider text-mute">{d}</span>
        ))}
      </div>

      {item.related.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4">
          {item.related.map((r) => (
            <Link key={r.href} href={r.href} className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-ivory transition hover:text-electric">
              {r.label} <ArrowUpRight size={13} />
            </Link>
          ))}
        </div>
      )}
    </motion.article>
  );
}

export function ResearchBoard() {
  const [filter, setFilter] = useState<"all" | Phase>("all");
  const { open } = useCollab();
  const items = researchItems.filter((r) => filter === "all" || r.phase === filter);

  return (
    <Section id="research" labelledBy="research-title" className="bg-gradient-to-b from-transparent via-charcoal/40 to-transparent">
      <SectionHeading
        id="research-title"
        chapter="CH. 02"
        kicker="Research & collaboration"
        title="In the"
        accent="arena."
        intro="A live view of what is finished, what is under investigation, and what is still only a proposal."
      />

      {site.showPlaceholderMarkers && (
        <p className="mb-8 max-w-3xl rounded-md border border-dashed border-electric/40 p-3 font-mono text-[0.7rem] leading-relaxed text-electric">
          Phase and status labels are provisional. Confirm each one in <code>data/collaborations.ts</code>.
        </p>
      )}

      <div role="group" aria-label="Filter by phase" className="mb-8 flex flex-wrap gap-2">
        {phases.map((p) => (
          <button
            key={p.id}
            onClick={() => setFilter(p.id)}
            aria-pressed={filter === p.id}
            className={`rounded-full border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-widest transition ${filter === p.id ? "border-electric bg-electric text-obsidian" : "border-white/15 text-mute hover:border-electric/60 hover:text-ivory"}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {items.map((r, i) => (
            <ResearchCard key={r.id} item={r} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>
      {items.length === 0 && <p className="mt-6 text-mute">Nothing in this phase yet.</p>}

      {/* Collaboration board */}
      <Reveal className="mt-24">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-12 md:flex-row md:items-end">
          <div className="flex items-center gap-5">
            <Mascot size={96} mood="happy" lantern={false} />
            <div>
              <p className="label text-electric">Collaboration board</p>
              <h3 className="mt-2 font-serif text-4xl leading-none sm:text-5xl">
                Who is in the <span className="italic text-vermilion">expedition</span>
              </h3>
            </div>
          </div>
          <Magnetic>
            <button onClick={open} className="inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-obsidian transition hover:bg-vermilion hover:text-ivory">
              <Handshake size={16} /> Pitch a Collaboration
            </button>
          </Magnetic>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {collaborations.map((c) => (
            <li key={c.id} className="rounded-sm border border-white/10 bg-charcoal p-5 transition hover:border-electric/50">
              <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-widest ${c.kind === "active" ? "border border-electric/50 text-electric" : "border border-white/15 text-mute"}`}>
                {c.kind === "active" && <PulseDot />}
                {c.kind === "active" ? "Active" : "Open"}
              </span>
              <p className="mt-4 font-serif text-xl leading-tight"><Editable text={c.name} /></p>
              <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-wider text-mute"><Editable text={c.affiliation} /></p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80"><Editable text={c.description} /></p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
