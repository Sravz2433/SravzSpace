"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { Reveal, Section, SectionHeading, Tilt } from "./ui";
import { articles, readingMinutes, type Article } from "@/data/articles";

export function ArticleCover({ seed, className = "" }: { seed: number; className?: string }) {
  // Deterministic abstract "network" art; decorative only.
  const pts = Array.from({ length: 14 }, (_, i) => {
    const a = ((i * 137.5 + seed * 47) % 360) * (Math.PI / 180);
    const r = 20 + ((i * 53 + seed * 31) % 70);
    const round = (n: number) => Math.round(n * 100) / 100; // stable SSR/client output
    return [round(150 + Math.cos(a) * r * 1.5), round(80 + Math.sin(a) * r * 0.8)] as const;
  });
  return (
    <svg viewBox="0 0 300 160" className={`h-full w-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="300" height="160" fill="#111317" />
      <circle cx={80 + seed * 40} cy="60" r="70" fill="#D94E34" opacity="0.28" />
      <circle cx={220 - seed * 30} cy="110" r="60" fill="#F2A93B" opacity="0.2" />
      {pts.map(([x, y], i) => pts.slice(i + 1, i + 3).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#F4EEE5" strokeOpacity="0.35" />))}
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 4 : 2.4} fill={i % 4 === 0 ? "#F2A93B" : "#F4EEE5"} />)}
    </svg>
  );
}

function ArticleCard({ a, i }: { a: Article; i: number }) {
  const date = a.status === "draft" ? "Draft · undated" : new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <Reveal delay={i * 0.08}>
      <Tilt max={4} className="h-full">
        <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-charcoal transition-colors duration-300 hover:border-electric hover:shadow-[0_0_40px_-12px_rgba(242,169,59,0.45)]">
          <div className="aspect-[16/8] overflow-hidden">
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><ArticleCover seed={i + 1} /></div>
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.66rem] uppercase tracking-[0.16em]">
              <span className="text-electric">{a.category}</span>
              {a.status === "draft" && <span className="rounded-full border border-vermilion px-2.5 py-0.5 text-vermilion">Draft</span>}
              <span className="text-mute">{date}</span>
              <span className="inline-flex items-center gap-1 text-mute"><Clock size={11} /> {readingMinutes(a)} min read</span>
            </div>
            <h3 className="mt-4 font-serif text-3xl font-medium leading-[1.05] transition-colors group-hover:text-electric sm:text-4xl">{a.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">{a.intro}</p>
            <blockquote className="mt-5 border-l-2 border-vermilion pl-4 font-serif text-xl italic leading-snug text-ivory">{a.pullQuote}</blockquote>
            <Link href={`/articles/${a.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs uppercase tracking-widest text-ivory after:absolute after:inset-0 hover:text-electric">
              Read {a.status === "draft" ? "draft" : "article"} <ArrowUpRight size={14} />
            </Link>
          </div>
        </article>
      </Tilt>
    </Reveal>
  );
}

export function ArticleGrid() {
  return (
    <Section id="articles" labelledBy="articles-title">
      <SectionHeading
        id="articles-title"
        chapter="CH. 06"
        kicker="Articles & research writing"
        title="Thinking"
        accent="out loud."
        intro="Scientific perspectives and technical essays. Pieces marked Draft are works in progress, not published articles."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {articles.map((a, i) => (
          <ArticleCard key={a.slug} a={a} i={i} />
        ))}
      </div>
    </Section>
  );
}
