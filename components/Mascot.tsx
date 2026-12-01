"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";

export type Mood = "happy" | "wow" | "sleepy" | "proud" | "wave";

interface Props {
  size?: number;
  mood?: Mood;
  float?: boolean;
  lantern?: boolean;
  className?: string;
}

/**
 * Pip — an original round, chubby little explorer cell.
 * Eyes follow the cursor; hover makes Pip gasp. Purely decorative (aria-hidden).
 */
export function Mascot({ size = 200, mood = "happy", float = true, lantern = true, className }: Props) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState(false);
  const px = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 });
  const py = useSpring(useMotionValue(0), { stiffness: 140, damping: 16 });

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 220) * 6;
        px.set((dx / d) * k);
        py.set((dy / d) * k);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce, px, py]);

  const m: Mood = hover ? "wow" : mood;
  const closedEyes = m === "sleepy" || m === "proud";

  return (
    <motion.div
      className={className}
      style={{ width: size, height: size, display: "inline-block" }}
      animate={float && !reduce ? { y: [0, -9, 0] } : undefined}
      transition={float && !reduce ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" } : undefined}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <svg ref={ref} viewBox="0 0 240 240" width="100%" height="100%" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${uid}-body`} cx="40%" cy="30%" r="85%">
            <stop offset="0%" stopColor="#FAC86F" />
            <stop offset="55%" stopColor="#F2A93B" />
            <stop offset="100%" stopColor="#D98A1E" />
          </radialGradient>
          <radialGradient id={`${uid}-glow`}>
            <stop offset="0%" stopColor="#F2A93B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F2A93B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ground shadow */}
        <ellipse cx="120" cy="226" rx="64" ry="8" fill="#000" opacity="0.35" />

        {/* feet */}
        <ellipse cx="88" cy="210" rx="20" ry="11" fill="#D98A1E" />
        <ellipse cx="152" cy="210" rx="20" ry="11" fill="#D98A1E" />

        {/* left arm (waves) */}
        <motion.g
          style={{ originX: "52px", originY: "140px" }}
          animate={m === "wave" && !reduce ? { rotate: [0, -38, 0, -38, 0] } : { rotate: 0 }}
          transition={{ duration: 1.6, repeat: m === "wave" ? Infinity : 0 }}
        >
          <circle cx="44" cy="142" r="17" fill={`url(#${uid}-body)`} />
        </motion.g>

        {/* body */}
        <ellipse cx="120" cy="132" rx="84" ry="78" fill={`url(#${uid}-body)`} />
        <ellipse cx="120" cy="160" rx="50" ry="40" fill="#F4EEE5" opacity="0.93" />

        {/* right arm + lantern */}
        <circle cx="196" cy="142" r="17" fill={`url(#${uid}-body)`} />
        {lantern && (
          <g>
            <circle className="mascot-glow" cx="208" cy="176" r="30" fill={`url(#${uid}-glow)`} />
            <path d="M200 160 Q208 150 216 160" stroke="#111317" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <rect x="198" y="160" width="20" height="26" rx="5" fill="#F4EEE5" stroke="#111317" strokeWidth="2.5" />
            <rect x="202" y="166" width="12" height="14" rx="3" fill="#F2A93B" />
          </g>
        )}

        {/* cheeks */}
        <circle cx="76" cy="140" r="11" fill="#D94E34" opacity="0.5" />
        <circle cx="164" cy="140" r="11" fill="#D94E34" opacity="0.5" />

        {/* eyes */}
        {closedEyes ? (
          <g stroke="#111317" strokeWidth="4" strokeLinecap="round" fill="none">
            {m === "proud" ? (
              <>
                <path d="M80 116 Q94 100 108 116" />
                <path d="M132 116 Q146 100 160 116" />
              </>
            ) : (
              <>
                <path d="M80 112 Q94 124 108 112" />
                <path d="M132 112 Q146 124 160 112" />
              </>
            )}
          </g>
        ) : (
          <g className="mascot-blink">
            <circle cx="94" cy="112" r="21" fill="#F4EEE5" stroke="#111317" strokeWidth="3" />
            <circle cx="146" cy="112" r="21" fill="#F4EEE5" stroke="#111317" strokeWidth="3" />
            <motion.g style={{ x: px, y: py }}>
              <circle cx="94" cy="112" r={m === "wow" ? 7 : 10} fill="#111317" />
              <circle cx="146" cy="112" r={m === "wow" ? 7 : 10} fill="#111317" />
              <circle cx="90" cy="107" r="3.2" fill="#F4EEE5" />
              <circle cx="142" cy="107" r="3.2" fill="#F4EEE5" />
            </motion.g>
          </g>
        )}

        {/* mouth */}
        {m === "wow" ? (
          <ellipse cx="120" cy="146" rx="7" ry="9" fill="#5a1a0f" />
        ) : m === "sleepy" ? (
          <path d="M110 146 Q120 150 130 146" stroke="#111317" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        ) : (
          <>
            <path d="M104 138 Q120 160 136 138 Z" fill="#5a1a0f" stroke="#111317" strokeWidth="3" strokeLinejoin="round" />
            <path d="M112 148 Q120 154 128 148 Q120 145 112 148 Z" fill="#D94E34" />
          </>
        )}

        {/* explorer cap */}
        <path d="M62 82 C66 34 174 34 178 82 Z" fill="#D94E34" stroke="#111317" strokeWidth="3" strokeLinejoin="round" />
        <path d="M54 82 Q120 100 186 82 Q120 70 54 82 Z" fill="#B53E27" stroke="#111317" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="120" cy="40" r="6" fill="#F2A93B" stroke="#111317" strokeWidth="2.5" />
        <circle cx="120" cy="62" r="11" fill="#F4EEE5" stroke="#111317" strokeWidth="2.5" />
        <path d="M120 54 L124 62 L120 70 L116 62 Z" fill="#D94E34" />
      </svg>
    </motion.div>
  );
}
