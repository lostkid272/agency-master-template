"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  once?: boolean;
}

const directionVariants = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: 40 },
  right: { x: -40 },
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  direction = "up",
  distance = 40,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-80px" });

  const hidden = directionVariants[direction];
  const hiddenWithDistance =
    direction === "up" || direction === "down"
      ? { opacity: 0, y: distance * (direction === "up" ? 1 : -1) }
      : { opacity: 0, x: distance * (direction === "left" ? 1 : -1) };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={hiddenWithDistance}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : hiddenWithDistance}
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