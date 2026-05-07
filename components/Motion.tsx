"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Transition } from "framer-motion";

type MotionBaseProps = {
  delay?: number;
  hover?: boolean;
  y?: number;
};

function transition(delay: number): Transition {
  return {
    duration: 0.34,
    ease: [0.22, 1, 0.36, 1] as const,
    delay
  };
}

export function MotionDiv({ delay = 0, hover = false, y = 18, ...props }: HTMLMotionProps<"div"> & MotionBaseProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={transition(delay)}
      whileHover={hover && !reduceMotion ? { y: -4 } : undefined}
      whileTap={hover && !reduceMotion ? { scale: 0.995 } : undefined}
      {...props}
    />
  );
}

export function MotionArticle({ delay = 0, hover = true, y = 18, ...props }: HTMLMotionProps<"article"> & MotionBaseProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={transition(delay)}
      whileHover={hover && !reduceMotion ? { y: -4 } : undefined}
      whileTap={hover && !reduceMotion ? { scale: 0.995 } : undefined}
      {...props}
    />
  );
}
