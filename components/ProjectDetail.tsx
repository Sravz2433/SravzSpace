import { Editable } from "./ui";
import type { Project } from "@/data/projects";

/** Server-compatible: used in the gallery's expanded view and on /projects/[slug]. */
export function PipelineDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-stretch gap-y-3" aria-label="Pipeline">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span className="rounded-sm border border-white/15 bg-obsidian px-3 py-2 font-mono text-[0.68rem] uppercase tracking-wider text-ivory">
            <span className="mr-2 text-electric">{String(i + 1).padStart(2, "0")}</span>
            {s}
          </span>
          {i < steps.length - 1 && (
            <svg width="26" height="10" viewBox="0 0 26 10" aria-hidden="true" className="mx-1 text-vermilion">
              <path d="M0 5H22M18 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="space-y-10">
      <div>
        <p className="label mb-3">Pipeline</p>
        <PipelineDiagram steps={project.pipeline} />
      </div>
      <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {project.sections.map((s) => (
          <div key={s.title}>
            <dt className="label text-vermilion">{s.title}</dt>
            <dd className="mt-2 text-[0.95rem] leading-relaxed text-ivory/85">
              {s.body && <p><Editable text={s.body} /></p>}
              {s.items && (
                <ul className="space-y-1">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="text-electric" aria-hidden="true">→</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
