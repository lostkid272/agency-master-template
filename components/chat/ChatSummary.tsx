"use client";

import { motion } from "framer-motion";
import { ProjectData } from "@/lib/types";
import { MagneticButton } from "@/animations/magnetic-button";

interface ChatSummaryProps {
  data: ProjectData;
  onReset: () => void;
  onExport: () => void;
}

export function ChatSummary({ data, onReset, onExport }: ChatSummaryProps) {
  const sections = [
    { label: "Brand Name", value: data.brandName },
    { label: "Personality", value: data.brandPersonality.join(", ") },
    { label: "Visual Style", value: data.visualStyle.join(", ") },
    { label: "Colour Direction", value: data.colorPreferences },
    { label: "Animation Energy", value: data.animationMood.join(", ") },
    { label: "Target Audience", value: data.targetAudience },
    { label: "Website Goals", value: data.websiteGoals.join(", ") },
    { label: "Competitors & Inspiration", value: data.competitorWebsites },
    { label: "Design Inspirations", value: data.inspiration.join(", ") },
    { label: "Additional Notes", value: data.additionalNotes },
  ].filter((s) => s.value && s.value.length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div className="glass rounded-2xl p-6 space-y-4">
        <h3 className="font-heading text-lg font-semibold text-white">
          Project Vision Summary
        </h3>

        <div className="space-y-3">
          {sections.map((section, i) => (
            <motion.div
              key={section.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="border-b border-white/5 pb-3 last:border-0 last:pb-0"
            >
              <p className="text-[11px] uppercase tracking-widest text-white/40 mb-1">
                {section.label}
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                {section.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <MagneticButton>
          <button
            onClick={onExport}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm text-white/80 transition-all duration-300"
          >
            Export as JSON
          </button>
        </MagneticButton>

        <MagneticButton>
          <button
            onClick={onReset}
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/5 text-sm text-white/50 hover:text-white/70 transition-all duration-300"
          >
            Start Over
          </button>
        </MagneticButton>
      </div>

      <p className="text-xs text-white/20 text-center">
        Your project brief is saved locally. Share the JSON export with your team to kick off development.
      </p>
    </motion.div>
  );
}