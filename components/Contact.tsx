"use client";

import { Download, Handshake, Mail } from "lucide-react";
import { useCollab } from "./CollabContext";
import { Mascot } from "./Mascot";
import { GithubIcon, LinkedinIcon, Magnetic, Reveal, Section, Sweep } from "./ui";
import { site } from "@/data/site";

export function Contact() {
  const { open } = useCollab();
  const icon =
    "group relative grid h-12 w-12 place-items-center rounded-full border border-white/15 text-mute transition hover:border-electric hover:text-electric";

  return (
    <Section id="contact" labelledBy="contact-title" className="overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[50vmax] w-[50vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-vermilion/[0.12] blur-[130px]" aria-hidden="true" />
      <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_0.5fr]">
        <div>
          <Reveal>
            <p className="label mb-5 flex items-center gap-3"><span className="text-electric">CH. 08</span><span className="h-px w-10 bg-vermilion" aria-hidden="true" /><span>Contact</span></p>
            <h2 id="contact-title" className="font-serif text-5xl font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              Have an interesting <Sweep className="italic text-vermilion">research question?</Sweep>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
              Open to meaningful research collaborations, scientific discussions, and opportunities at the intersection of computation and biology.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-ivory transition hover:bg-electric hover:text-obsidian">
                  <Mail size={16} /> {site.email}
                </a>
              </Magnetic>
              <Magnetic>
                <button onClick={open} className="inline-flex items-center gap-2 rounded-full border border-electric px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-electric transition hover:bg-electric hover:text-obsidian">
                  <Handshake size={16} /> Collaboration inquiry
                </button>
              </Magnetic>
              <Magnetic>
                <a href={site.cvUrl} download className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-ivory transition hover:border-electric hover:text-electric">
                  <Download size={16} /> Download CV
                </a>
              </Magnetic>
            </div>
            <ul className="mt-8 flex items-center gap-3" aria-label="Social links">
              <li><a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className={icon}><GithubIcon /></a></li>
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className={icon}><LinkedinIcon /></a></li>
              <li><a href={`mailto:${site.email}`} aria-label="Email" className={icon}><Mail size={20} /></a></li>
            </ul>
            {site.showPlaceholderMarkers && (!site.emailVerified || !site.linkedinVerified) && (
              <p className="mt-5 max-w-lg rounded-md border border-dashed border-electric/40 p-3 font-mono text-[0.68rem] leading-relaxed text-electric">
                Email{!site.linkedinVerified ? " and LinkedIn" : ""} are placeholders — set them in <code>data/site.ts</code>.
              </p>
            )}
          </Reveal>
        </div>
        <div className="mx-auto hidden lg:block"><Mascot size={210} mood="proud" /></div>
      </div>
    </Section>
  );
}
