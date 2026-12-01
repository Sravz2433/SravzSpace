"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectDetail } from "./ProjectDetail";
import { Editable, GithubIcon, PulseDot, Reveal, Section, SectionHeading, Tilt } from "./ui";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";

const phaseLabel = { completed: "Completed", ongoing: "Ongoing", proposed: "Proposed" } as const;

function PhaseTag({ project }: { project: Project }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-electric">
      {project.phase === "ongoing" ? <PulseDot /> : <span className="h-2 w-2 rounded-full bg-electric/60" aria-hidden="true" />}
      {phaseLabel[project.phase]}
    </span>
  );
}

function Repo({ project }: { project: Project }) {
  return project.repo ? (
    <a href={project.repo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-ivory hover:text-electric">
      <GithubIcon size={14} /> Code
    </a>
  ) : (
    <a href={site.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-widest text-mute hover:text-electric" title="Repository link not added yet — opens GitHub profile">
      <GithubIcon size={14} /> Profile <span className="placeholder-text">[repo link]</span>
    </a>
  );
}

function ExpandedProject({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div className="absolute inset-0 bg-black/75 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dlg-${project.slug}`}
        layoutId={`card-${project.slug}`}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-lg border border-electric/40 bg-charcoal p-6 outline-none sm:rounded-lg sm:p-10"
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
      >
        <button onClick={onClose} aria-label="Close project details" className="absolute right-4 top-4 rounded-full border border-white/15 p-2 text-mute transition hover:border-electric hover:text-electric">
          <X size={18} />
        </button>
        <p className="label text-electric">Project {project.number}</p>
        <h3 id={`dlg-${project.slug}`} className="mt-2 max-w-3xl pr-10 font-serif text-3xl leading-tight sm:text-5xl">{project.title}</h3>
        <div className="mt-4 flex flex-wrap items-center gap-5">
          <PhaseTag project={project} />
          {project.phaseNote && <span className="text-xs text-mute"><Editable text={project.phaseNote} /></span>}
        </div>
        <div className="mt-8"><ProjectDetail project={project} /></div>
        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
          <Repo project={project} />
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-electric hover:underline">
            Open full page <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectGallery() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const current = projects.find((p) => p.slug === openSlug);

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading
        id="projects-title"
        chapter="CH. 03"
        kicker="Research projects"
        title="Built to"
        accent="be tested."
        intro="Five projects across genomics, structure, single-cell biology and applied biotechnology. Open any card for the full breakdown."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.07} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <Tilt max={3} className="h-full">
              <motion.div
                layoutId={`card-${p.slug}`}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                onClick={() => setOpenSlug(p.slug)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpenSlug(p.slug))}
                className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-sm border border-white/10 bg-charcoal p-6 transition-colors hover:border-electric/60 sm:p-8"
              >
                <span className="pointer-events-none absolute -right-2 -top-6 font-serif text-[8rem] italic leading-none text-ivory/[0.05] transition-colors group-hover:text-vermilion/20" aria-hidden="true">{p.number}</span>
                <div className="relative flex items-center justify-between">
                  <PhaseTag project={p} />
                  <ArrowUpRight size={18} className="text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric" aria-hidden="true" />
                </div>
                <h3 className="relative mt-5 font-serif text-2xl font-medium leading-tight sm:text-3xl">{p.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-mute">{p.summary}</p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-wider text-mute">{t}</span>
                  ))}
                </div>
                <div className="relative mt-3 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-sm bg-obsidian px-2 py-0.5 font-mono text-[0.64rem] text-electric">{t}</span>
                  ))}
                </div>
                <div className="relative mt-auto flex items-center justify-between pt-6">
                  <Repo project={p} />
                  <span className="font-mono text-[0.66rem] uppercase tracking-widest text-ivory/70 group-hover:text-electric">Details</span>
                </div>
              </motion.div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>{current && <ExpandedProject key={current.slug} project={current} onClose={() => setOpenSlug(null)} />}</AnimatePresence>
    </Section>
  );
}
