"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";
import { Mascot } from "./Mascot";
import { Editable, Reveal, Section, SectionHeading } from "./ui";
import { publications, type Publication } from "@/data/publications";

type View = "abstract" | "spark";

function PublicationCard({ pub, index }: { pub: Publication; index: number }) {
  const reduce = useReducedMotion();
  const uid = useId();
  const [view, setView] = useState<View>("abstract");
  const tabs: { id: View; label: string }[] = [
    { id: "abstract", label: "The Formal Abstract" },
    { id: "spark", label: "The Spark" },
  ];

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      setView((v) => (v === "abstract" ? "spark" : "abstract"));
    }
  };

  const link = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
  const sparkItems = [
    ["The question", pub.spark.question],
    ["Why it mattered", pub.spark.why],
    ["The hard part", pub.spark.challenge],
    ["The twist", pub.spark.twist],
    ["The contribution", pub.spark.contribution],
  ];

  return (
    <Reveal className={index % 2 ? "lg:ml-24" : "lg:mr-24"}>
      <article className="group relative overflow-hidden rounded-sm border border-white/10 bg-charcoal transition-colors duration-500 hover:border-electric/60">
        <span className="absolute inset-y-0 left-0 w-1 bg-vermilion" aria-hidden="true" />
        <span className="pointer-events-none absolute -right-4 -top-10 font-serif text-[12rem] italic leading-none text-ivory/[0.04]" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(600px circle at 20% 0%, rgba(242,169,59,0.08), transparent 60%)" }} aria-hidden="true" />

        <div className="relative p-6 sm:p-9 lg:p-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.16em]">
            <span className="text-electric">No. {String(index + 1).padStart(2, "0")}</span>
            <span className="text-mute"><Editable text={pub.year} /></span>
            <span className="rounded-full border border-electric/40 px-3 py-1 text-electric"><Editable text={pub.status} /></span>
          </div>

          <h3 className="mt-5 max-w-3xl font-serif text-3xl font-medium leading-[1.05] text-ivory sm:text-4xl lg:text-5xl">
            <Editable text={pub.title} />
          </h3>

          <dl className="mt-6 grid gap-x-10 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="label">Authors</dt>
              <dd className="mt-1 text-ivory/90"><Editable text={pub.authors} /></dd>
            </div>
            <div>
              <dt className="label">Author position</dt>
              <dd className="mt-1 text-ivory/90"><Editable text={pub.authorPosition} /></dd>
            </div>
            <div>
              <dt className="label">Venue</dt>
              <dd className="mt-1 text-ivory/90"><Editable text={pub.venue} /></dd>
            </div>
            <div>
              <dt className="label">DOI / URL</dt>
              <dd className="mt-1">
                {link ? (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-electric hover:underline">
                    {pub.doi ?? link} <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="placeholder-text">[DOI or official URL — add]</span>
                )}
              </dd>
            </div>
          </dl>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Research domains">
            {pub.domains.map((d, i) => (
              <li key={`${d}-${i}`}className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-mute">
                <Editable text={d} />
              </li>
            ))}
          </ul>

          {/* Toggle */}
          <div role="tablist" aria-label="Publication views" onKeyDown={onKey} className="mt-9 inline-flex rounded-full border border-white/12 bg-obsidian p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={view === t.id}
                aria-controls={`${uid}-panel`}
                tabIndex={view === t.id ? 0 : -1}
                onClick={() => setView(t.id)}
                className={`relative rounded-full px-4 py-2 font-mono text-[0.7rem] uppercase tracking-widest transition-colors sm:px-5 ${view === t.id ? "text-obsidian" : "text-mute hover:text-ivory"}`}
              >
                {view === t.id && <motion.span layoutId={`${uid}-pill`} className="absolute inset-0 rounded-full bg-electric" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 [perspective:1400px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={view}
                role="tabpanel"
                id={`${uid}-panel`}
                aria-labelledby={`${uid}-tab-${view}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, rotateX: -60 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, rotateX: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, rotateX: 60 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                style={{ transformOrigin: "50% 0%" }}
              >
                {view === "abstract" ? (
                  <p className="max-w-3xl text-base leading-[1.75] text-ivory/85 sm:text-lg">
                    <Editable text={pub.abstract} />
                  </p>
                ) : (
                  <ol className="grid max-w-4xl gap-5 sm:grid-cols-2">
                    {sparkItems.map(([k, v], i) => (
                      <li key={k} className={i === 4 ? "sm:col-span-2" : ""}>
                        <p className="label text-vermilion">{k}</p>
                        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ivory/85">
                          <Editable text={v} />
                        </p>
                      </li>
                    ))}
                  </ol>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="label">Research contribution</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ivory/85"><Editable text={pub.contribution} /></p>
            </div>
            <div>
              <p className="label">Methodologies</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {pub.methods.map((m, i) => (
                  <li key={`${m}-${i}`}className="rounded-sm bg-obsidian px-2.5 py-1 font-mono text-[0.68rem] text-electric">
                    <Editable text={m} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Publications() {
  return (
    <Section id="publications" labelledBy="pub-title">
      <SectionHeading
        id="pub-title"
        chapter="CH. 01"
        kicker="Publications"
        title="Behind the"
        accent="curtain."
        intro="Each paper has two faces: the formal abstract, and the question that set it in motion. Flip a card to see both."
      />
      <div className="relative space-y-10 lg:space-y-16">
        <div className="pointer-events-none absolute -top-40 right-0 hidden origin-bottom lg:block" aria-hidden="true">
          <Mascot size={120} mood="wow" lantern={false} />
        </div>
        {publications.map((p, i) => (
          <PublicationCard key={p.slug} pub={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
