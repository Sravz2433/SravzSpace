"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mascot } from "./Mascot";

const KEY = "ssm-intro-seen";

/** Theatrical curtain loader. Shown once per session; skipped for reduced motion. */
export function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (seen || reduce) {
      setShow(false);
      return;
    }
    const t = window.setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    }, 1900);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <>
      <noscript>
        <style>{`.ssm-loader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence>
        {show && (
          <motion.div className="ssm-loader fixed inset-0 z-[90] flex items-center justify-center" exit={{ transition: { duration: 0.9 } }} aria-hidden="true">
            {/* curtains */}
            <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-obsidian" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} />
            <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-obsidian" exit={{ y: "100%" }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} />
            <motion.div className="relative z-10 flex flex-col items-center gap-6" exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}>
              <Mascot size={130} mood="wave" />
              <p className="font-serif text-4xl text-ivory">
                Sravz<span className="italic text-vermilion">Space</span>
              </p>
              <p className="label text-electric">Preparing the expedition</p>
              <div className="h-px w-44 overflow-hidden bg-white/10">
                <motion.div className="h-full bg-vermilion" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.6, ease: "easeInOut" }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
