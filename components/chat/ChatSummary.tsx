"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ProjectData } from "@/lib/types";
import { generateBrief, GeneratedBrief } from "@/lib/brief-generator";
import { ProjectBrief } from "./ProjectBrief";
import { MagneticButton } from "@/animations/magnetic-button";

interface ChatSummaryProps {
  data: ProjectData;
  onReset: () => void;
  onExport: () => void;
}

export function ChatSummary({ data, onReset, onExport }: ChatSummaryProps) {
  const [brief, setBrief] = useState<GeneratedBrief | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    // Simulate brief generation with a delay for the luxury feel
    const timer = setTimeout(() => {
      const generated = generateBrief(data);
      setBrief(generated);
      setIsGenerating(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [data]);

  if (isGenerating) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-8 text-center space-y-4"
      >
        <div className="flex justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white/30 animate-bounce [animation-delay:0ms]" />
          <span className="w-2 h-2 rounded-full bg-white/30 animate-bounce [animation-delay:150ms]" />
          <span className="w-2 h-2 rounded-full bg-white/30 animate-bounce [animation-delay:300ms]" />
        </div>
        <p className="text-sm text-white/50">
          Synthesizing your vision into a structured brief…
        </p>
        <p className="text-[10px] text-white/20">
          Analyzing brand identity · Mapping visual direction · Calculating premium level
        </p>
      </motion.div>
    );
  }

  if (!brief) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <ProjectBrief brief={brief} />

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="flex flex-wrap items-center justify-center gap-3 pt-4"
      >
        <MagneticButton>
          <button
            onClick={onExport}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-sm text-white/80 transition-all duration-300"
          >
            Export Brief (JSON)
          </button>
        </MagneticButton>

        <MagneticButton>
          <button
            onClick={() => {
              const fullBrief = generateBrief(data);
              const json = JSON.stringify(fullBrief, null, 2);
              const blob = new Blob([json], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = window.document.createElement("a");
              a.href = url;
              a.download = `${data.brandName || "project"}-brief.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="px-6 py-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-sm text-indigo-300/80 transition-all duration-300"
          >
            Download Brief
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
      </motion.div>

      <p className="text-xs text-white/15 text-center">
        This brief was generated from your conversation. Share it with your team or export it as structured data.
      </p>
    </motion.div>
  );
}