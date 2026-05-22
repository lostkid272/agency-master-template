"use client";

import { useRef, useEffect, useCallback } from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  stagger?: number;
  delay?: number;
  type?: "chars" | "words";
  once?: boolean;
}

export function TextReveal({
  text,
  className = "",
  as: Tag = "h1",
  stagger = 0.025,
  delay = 0,
  type = "chars",
  once = true,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  const animate = useCallback(async () => {
    if (!containerRef.current || hasAnimated.current) return;

    const elements = containerRef.current.querySelectorAll<HTMLSpanElement>(
      type === "chars" ? ".char-reveal" : ".word-reveal > span"
    );

    if (!elements.length) return;

    hasAnimated.current = true;

    // Dynamically import GSAP only when used
    const gsap = (await import("gsap")).default;

    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger,
      delay,
      ease: "power3.out",
    });
  }, [stagger, delay, type]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            if (once) observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [animate, once]);

  const renderContent = () => {
    if (type === "chars") {
      return text.split("").map((char, i) => (
        <span
          key={i}
          className="char-reveal"
          style={{ opacity: 0, transform: "translateY(24px)", display: "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ));
    }

    return text.split(" ").map((word, i) => (
      <span key={i} className="word-reveal">
        <span
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            display: "inline-block",
          }}
        >
          {word}
          {i < text.split(" ").length - 1 ? "\u00A0" : ""}
        </span>
      </span>
    ));
  };

  return (
    // @ts-expect-error -- dynamic tag
    <Tag ref={containerRef} className={className}>
      {renderContent()}
    </Tag>
  );
}