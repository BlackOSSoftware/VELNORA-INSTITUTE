"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[70] h-1 origin-left bg-linear-to-r from-teal via-gold to-navy"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
