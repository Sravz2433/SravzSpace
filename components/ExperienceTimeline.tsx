"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Mascot } from "./Mascot";
import { Editable, Reveal, Section, SectionHeading } from "./ui";
import { experience } from "@/data/experience";

export function ExperienceTimeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="experience" labelledBy="exp-title">
      <SectionHeading
        id="exp-title"
        chapter="CH. 04"
        kicker="Research journey"
        title="The path"
        accent="so far."
        intro="Positions and institutions that shaped the work. Dates and details appear as they are verified."
      />
      <ol ref={ref} className="relative ml-3 space-y-14 border-l border-white/10 pl-8 sm:ml-6 sm:pl-14">
        <motion.span className="absolute -left-px top-0 w-px bg-electric" style={{ height: reduce ? "100%" : fill }} aria-hidden="true" />
        {!reduce && (
          <motion.span className="absolute -left-[34px] z-10 hidden -translate-y-1/2 sm:block" style={{ top }} aria-hidden="true">
            <Mascot size={68} mood="happy" float={false} lantern={false} />
          </motion.span>
        )}
        {experience.map((e, i) => (
          <li key={e.id} className="relative">
            <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 border-vermilion bg-obsidian sm:-left-[63px]" aria-hidden="true" />
            <Reveal>
              <p className="label text-electric"><Editable text={e.duration} /></p>
              <h3 className="mt-2 font-serif text-3xl font-medium leading-tight sm:text-4xl">
                <Editable text={e.position} />
              </h3>
              <p className="mt-1 text-lg text-ivory/90"><Editable text={e.institution} /></p>
              <dl className="mt-5 grid gap-x-10 gap-y-5 text-sm leading-relaxed text-ivory/85 md:grid-cols-2">
                <div>
                  <dt className="label text-vermilion">Supervisor</dt>
                  <dd className="mt-1"><Editable text={e.supervisor} /></dd>
                </div>
                <div>
                  <dt className="label text-vermilion">Research project</dt>
                  <dd className="mt-1"><Editable text={e.project} /></dd>
                </div>
                <div>
                  <dt className="label text-vermilion">Responsibilities</dt>
                  <dd className="mt-1">
                    <ul className="space-y-1">{e.responsibilities.map((r) => <li key={r}><Editable text={r} /></li>)}</ul>
                  </dd>
                </div>
                <div>
                  <dt className="label text-vermilion">Technical contributions</dt>
                  <dd className="mt-1">
                    <ul className="space-y-1">{e.contributions.map((r) => <li key={r}><Editable text={r} /></li>)}</ul>
                  </dd>
                </div>
              </dl>
            </Reveal>
            {i < experience.length - 1 && <span className="sr-only">Next position</span>}
          </li>
        ))}
      </ol>
    </Section>
  );
}
