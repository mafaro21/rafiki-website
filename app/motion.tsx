"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const elements = { article: motion.article, div: motion.div, li: motion.li };

const shifts = {
  up: { y: [22, 0] },
  left: { x: [-24, 0] },
  right: { x: [24, 0] },
};

export function Reveal({ as = "div", className, id, from = "up", delay = 0, children }: {
  as?: keyof typeof elements;
  className?: string;
  id?: string;
  from?: keyof typeof shifts;
  delay?: number;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const Element = elements[as];

  return (
    <Element
      className={className}
      id={id}
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: [0.65, 1], ...shifts[from] }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: "easeOut" }}
    >
      {children}
    </Element>
  );
}
