"use client";

import Link from "next/link";
import { MagneticButton } from "@/animations/magnetic-button";
import { ScrollReveal } from "@/animations/scroll-reveal";
import { PageTransition } from "@/animations/page-transition";
import { TextReveal } from "@/animations/text-reveal";
import { ArrowRight, Sparkles, MessageCircle, Palette, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <span className="font-heading text-lg font-semibold text-white">
              HyperSaaS
              <span className="text-white/40"> Studio</span>
            </span>

            <div className="flex items-center gap-4">
              <Link
                href="/onboarding"
                className="group flex items-center gap-2 px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm text-white/80 transition-all duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Start Brief</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-16">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/50 mb-8">
                <Sparkles className="w-3 h-3 text-white/30" />
                Premium SaaS Starter Kits
              </div>
            </ScrollReveal>

            <TextReveal
              text="Your Vision."
              as="h1"
              className="font-heading text-5xl md:text-7xl font-semibold text-white mb-2"
              stagger={0.04}
            />
            <TextReveal
              text="Our Motion Engine."
              as="h1"
              className="font-heading text-5xl md:text-7xl font-semibold text-gradient-accent mb-6"
              stagger={0.04}
              delay={0.6}
            />

            <ScrollReveal delay={0.8}>
              <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
                Cinematic, immersive SaaS websites powered by Framer Motion, GSAP, and Lenis.
                Tell us your vision — we&apos;ll help bring it to life.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={1}>
              <div className="flex items-center justify-center gap-4">
                <Link href="/onboarding">
                  <MagneticButton>
                    <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors">
                      Start Your Brief
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </MagneticButton>
                </Link>

                <Link href="/onboarding">
                  <MagneticButton>
                    <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl glass text-sm text-white/80 hover:text-white transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      Chat with Strategist
                    </span>
                  </MagneticButton>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Features */}
        <section className="py-section px-6">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white text-center mb-4">
                Everything You Need
              </h2>
              <p className="text-white/40 text-center mb-16 max-w-xl mx-auto">
                A complete animation engine and strategic onboarding for premium SaaS brands.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <ScrollReveal key={feature.title} delay={0.1 * i}>
                  <div className="glass rounded-2xl p-6 hover:bg-white/[0.05] transition-colors group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors">
                      {feature.icon}
                    </div>
                    <h3 className="font-heading text-base font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-section-lg px-6">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="font-heading text-3xl md:text-5xl font-semibold text-white mb-6">
                Ready to Build Something
                <span className="text-gradient-accent"> Extraordinary</span>?
              </h2>
              <p className="text-white/40 mb-10 max-w-lg mx-auto">
                Your vision, our expertise. Let&apos;s craft a digital experience that stands apart.
              </p>

              <Link href="/onboarding">
                <MagneticButton>
                  <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors">
                    Begin Your Discovery
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </MagneticButton>
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 py-8 px-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <span className="text-xs text-white/20">
              © 2025 HyperSaaS Studio
            </span>
            <span className="text-xs text-white/20">
              Premium SaaS Starter Kits
            </span>
          </div>
        </footer>
      </main>
    </PageTransition>
  );
}

const features = [
  {
    title: "AI-Powered Onboarding",
    description:
      "A conversational strategist that learns your brand's personality, vision, and goals — then generates a structured project brief.",
    icon: <MessageCircle className="w-4 h-4 text-white/60" />,
  },
  {
    title: "Cinematic Motion Engine",
    description:
      "GSAP text reveals, Framer Motion scroll animations, Lenis smooth scrolling, magnetic buttons, and parallax — all reusable.",
    icon: <Zap className="w-4 h-4 text-white/60" />,
  },
  {
    title: "Luxury Design System",
    description:
      "Dark mode by default. Glassmorphism, text gradients, premium typography, and a refined palette inspired by the best in tech.",
    icon: <Palette className="w-4 h-4 text-white/60" />,
  },
];