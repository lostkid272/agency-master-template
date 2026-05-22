"use client";

import { ChatBot } from "@/components/chat/ChatBot";
import { PageTransition } from "@/animations/page-transition";
import { ProjectData } from "@/lib/types";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OnboardingPage() {
  const handleComplete = (data: ProjectData) => {
    console.log("Project brief complete:", data);
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 glass border-b border-white/5">
          <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-medium">Back</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-white/30">
                Creative Strategy
              </span>
            </div>
          </div>
        </header>

        {/* Chat area */}
        <div className="flex-1 flex">
          <div className="flex-1 max-w-3xl mx-auto w-full flex flex-col">
            <ChatBot onComplete={handleComplete} />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}