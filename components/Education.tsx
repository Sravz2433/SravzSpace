import { Download, GraduationCap } from "lucide-react";
import { Editable, Magnetic, Reveal, Section, SectionHeading } from "./ui";
import { education } from "@/data/education";
import { site } from "@/data/site";

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-sm border border-white/10 bg-charcoal p-6 transition hover:border-electric/50">
      <p className="label text-vermilion">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ivory/85">
        {items.map((i) => (
          <li key={i}><Editable text={i} /></li>
        ))}
      </ul>
    </div>
  );
}

export function Education() {
  return (
    <Section id="education" labelledBy="edu-title">
      <SectionHeading id="edu-title" chapter="CH. 07" kicker="Education & academic profile" title="Where it" accent="began." />
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative overflow-hidden rounded-sm border border-white/10 bg-charcoal p-8 sm:p-10">
            <span className="absolute inset-y-0 left-0 w-1 bg-vermilion" aria-hidden="true" />
            <GraduationCap className="text-electric" size={28} aria-hidden="true" />
            <h3 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">{education.degree}</h3>
            <p className="mt-2 text-lg text-ivory/90">{education.institution}</p>
            <p className="label mt-4 text-electric"><Editable text={education.graduation} /></p>
            <ul className="mt-5 space-y-1.5 text-sm text-ivory/85">
              {education.details.map((d) => <li key={d}><Editable text={d} /></li>)}
            </ul>
            <div className="mt-8">
              <Magnetic>
                <a href={site.cvUrl} download className="inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-obsidian transition hover:bg-vermilion hover:text-ivory">
                  <Download size={16} /> Download CV
                </a>
              </Magnetic>
              {!site.cvVerified && site.showPlaceholderMarkers && (
                <p className="mt-3 text-xs text-electric">The CV file is a placeholder until the final PDF is added to <code>public/cv/</code>.</p>
              )}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Block title="Certifications" items={education.certifications} />
            <Block title="Achievements" items={education.achievements} />
            <Block title="Conference participation" items={education.conferences} />
            <Block title="Research milestones" items={education.milestones} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
