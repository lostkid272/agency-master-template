"use client";

import { motion } from "framer-motion";
import { GeneratedBrief } from "@/lib/brief-generator";

interface ProjectBriefProps {
  brief: GeneratedBrief;
}

export function ProjectBrief({ brief }: ProjectBriefProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center space-y-4 pb-6 border-b border-white/5"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] uppercase tracking-widest text-white/40">
            Project Brief
          </span>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-semibold text-white">
          {brief.brandName}
        </h1>

        <div className="flex items-center justify-center gap-4 text-sm text-white/40">
          <span>{new Date(brief.generatedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-gradient-accent font-medium">{brief.premiumLabel}</span>
        </div>
      </motion.div>

      {/* Sections */}
      {brief.sections.map((section, sectionIdx) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.1 + sectionIdx * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="glass rounded-2xl p-6 space-y-4"
        >
          {/* Section header */}
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-widest text-white/20 font-mono">
                {(sectionIdx + 1).toString().padStart(2, "0")}
              </span>
              <h2 className="font-heading text-lg font-semibold text-white">
                {section.title}
              </h2>
            </div>
            <p className="text-xs text-white/30 ml-10">
              {section.subtitle}
            </p>
          </div>

          {/* Content */}
          <div className="space-y-3 ml-10">
            {section.content.map((item) => (
              <div key={item.label}>
                <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1.5">
                  {item.label}
                </p>

                {item.type === "badge" && Array.isArray(item.value) && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.value.map((v) => (
                      <span
                        key={v}
                        className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/70"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                )}

                {item.type === "list" && Array.isArray(item.value) && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
                    {item.value.map((v) => (
                      <div
                        key={v}
                        className="flex items-center gap-2 text-sm text-white/70"
                      >
                        <svg
                          className="w-3 h-3 text-emerald-400/70 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {v}
                      </div>
                    ))}
                  </div>
                )}

                {item.type === "rating" && typeof item.value === "string" && (
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }, (_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < brief.premiumLevel
                              ? "bg-gradient-to-r from-indigo-400 to-violet-400"
                              : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-white/50 font-mono">{item.value}</span>
                  </div>
                )}

                {(!item.type || item.type === "text") && typeof item.value === "string" && (
                  <p className="text-sm text-white/70 leading-relaxed whitespace-pre-line">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center pt-4 pb-2"
      >
        <p className="text-[10px] uppercase tracking-widest text-white/15">
          Generated by HyperSaaS Studio · Creative Strategy Engine
        </p>
      </motion.div>
    </div>
  );
}