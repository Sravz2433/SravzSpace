"use client";

import { ArrowUp } from "lucide-react";
import { Mascot } from "./Mascot";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-8 lg:px-14">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-center gap-5">
          <Mascot size={64} mood="sleepy" float={false} lantern={false} />
          <div>
            <p className="font-serif text-3xl">
              Sravz<span className="italic text-vermilion">Space</span>
            </p>
            <p className="label mt-1">{site.nameUpper}</p>
            <p className="label mt-1 normal-case tracking-wider">{site.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <p className="font-mono text-[0.7rem] text-mute">© {new Date().getFullYear()} {site.brand} · {site.name}. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            aria-label="Back to top"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-ivory transition hover:-translate-y-1 hover:border-electric hover:text-electric"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
