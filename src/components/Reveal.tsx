"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  amount?: number;
  /** Uses a CSS keyframe entrance so above-the-fold content paints without JS. */
  immediate?: boolean;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  x = 0,
  scale = 1,
  duration = 0.55,
  amount = 0.25,
  immediate = false,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (immediate) {
    return (
      <div
        className={`animate-rise ${className ?? ""}`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    );
  }

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
