import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Editable } from "@/components/ui";
import { projects } from "@/data/projects";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article className="mx-auto max-w-5xl px-5 pb-28 pt-32 sm:px-8">
      <Link href="/#projects" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-mute hover:text-electric">
        <ArrowLeft size={14} /> All projects
      </Link>
      <p className="label mt-10 text-electric">Project {p.number} · {p.phase}</p>
      <h1 className="mt-3 font-serif text-5xl font-medium leading-[0.98] sm:text-7xl">{p.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{p.summary}</p>
      {p.phaseNote && <p className="mt-3 text-sm text-ivory/80"><Editable text={p.phaseNote} /></p>}
      <div className="mt-6 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span key={t} className="rounded-sm bg-charcoal px-2.5 py-1 font-mono text-xs text-electric">{t}</span>
        ))}
      </div>
      <div className="mt-14 border-t border-white/10 pt-12">
        <ProjectDetail project={p} />
      </div>
    </article>
  );
}
