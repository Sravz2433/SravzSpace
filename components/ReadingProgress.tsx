"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left bg-vermilion" style={{ scaleX: x }} />;
}
