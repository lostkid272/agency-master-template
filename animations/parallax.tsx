"use client";

import { useRef, useEffect, ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 0.5,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hasInit = useRef(false);

  useEffect(() => {
    if (!ref.current || hasInit.current) return;

    const initParallax = async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      hasInit.current = true;

      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (!ref.current) return;
          const y = self.progress * 100 * speed * (speed < 0 ? 1 : -1);
          gsap.set(ref.current, { y, overwrite: "auto" });
        },
      });
    };

    initParallax();

    return () => {
      // cleanup handled by GSAP
    };
  }, [speed]);

  return (
    <div ref={ref} className={`parallax-layer ${className}`}>
      {children}
    </div>
  );
}