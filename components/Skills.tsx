"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Reveal, Section, SectionHeading } from "./ui";
import { skillGroups } from "@/data/skills";

/** Decorative constellation: one cluster per category, active cluster lights up. */
function Constellation({ activeId }: { activeId: string }) {
  const clusters = useMemo(() => {
    const n = skillGroups.length;
    return skillGroups.map((g, gi) => {
      const ang = (gi / n) * Math.PI * 2 - Math.PI / 2;
      // Round so server and client render identical attribute strings (avoids hydration mismatch).
      const round = (n: number) => Math.round(n * 100) / 100;
      const cx = round(150 + Math.cos(ang) * 88);
      const cy = round(150 + Math.sin(ang) * 88);
      const nodes = g.items.map((it, i) => {
        const a = (i / g.items.length) * Math.PI * 2 + gi;
        const r = 16 + (i % 3) * 7;
        return { it, x: round(cx + Math.cos(a) * r), y: round(cy + Math.sin(a) * r) };
      });
      return { id: g.id, cx, cy, nodes };
    });
  }, []);

  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" role="img" aria-label="Decorative skill constellation; the highlighted cluster matches the selected category">
      <circle cx="150" cy="150" r="5" fill="#D94E34" />
      {clusters.map((c) => {
        const on = c.id === activeId;
        return (
          <g key={c.id} style={{ transition: "opacity .5s" }} opacity={on ? 1 : 0.28}>
            <line x1="150" y1="150" x2={c.cx} y2={c.cy} stroke={on ? "#F2A93B" : "#F4EEE5"} strokeOpacity={on ? 0.8 : 0.3} />
            {c.nodes.map((n) => (
              <line key={n.it} x1={c.cx} y1={c.cy} x2={n.x} y2={n.y} stroke="#F4EEE5" strokeOpacity="0.25" />
            ))}
            <circle cx={c.cx} cy={c.cy} r="6" fill={on ? "#F2A93B" : "#A1A1AA"} />
            {c.nodes.map((n) => (
              <circle key={n.it} cx={n.x} cy={n.y} r="2.6" fill={on ? "#F2A93B" : "#A1A1AA"} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function Skills() {
  const [active, setActive] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === active)!;

  return (
    <Section id="skills" labelledBy="skills-title" className="bg-gradient-to-b from-transparent via-charcoal/40 to-transparent">
      <SectionHeading
        id="skills-title"
        chapter="CH. 05"
        kicker="Technical expertise"
        title="The"
        accent="toolkit."
        intro="Grouped by what each tool is for. No scores — just what is in daily use."
      />
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.4fr_0.8fr]">
        <Reveal>
          <div role="tablist" aria-label="Skill categories" aria-orientation="vertical" className="flex flex-col">
            {skillGroups.map((g, i) => (
              <button
                key={g.id}
                role="tab"
                id={`skill-tab-${g.id}`}
                aria-selected={active === g.id}
                aria-controls="skill-panel"
                onClick={() => setActive(g.id)}
                onMouseEnter={() => setActive(g.id)}
                className={`group flex items-baseline gap-4 border-b border-white/10 py-4 text-left transition ${active === g.id ? "text-ivory" : "text-mute hover:text-ivory"}`}
              >
                <span className={`font-mono text-xs ${active === g.id ? "text-electric" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`font-serif text-2xl leading-tight sm:text-3xl ${active === g.id ? "italic text-vermilion" : ""}`}>{g.title}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} className="min-h-[18rem]">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
              <p className="max-w-md text-mute">{group.blurb}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {group.items.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="cursor-default rounded-sm border border-white/12 bg-charcoal px-4 py-2.5 font-mono text-sm text-ivory transition hover:border-electric hover:text-electric"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mx-auto hidden aspect-square w-full max-w-[300px] lg:block">
          <Constellation activeId={active} />
        </div>
      </div>
    </Section>
  );
}
