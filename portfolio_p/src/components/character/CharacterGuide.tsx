"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import type { PomViewModel } from "@/three/pomEngine";
import { clipIdToStateName } from "@/three/CharacterAnimations";
import type { SectionId } from "@/hooks/useScrollSection";

const CharacterController = dynamic(
  () => import("@/three/CharacterController").then((m) => m.CharacterController),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#F3E8FF]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#7C3AED] border-t-transparent" />
      </div>
    ),
  }
);

interface CharacterGuideProps {
  activeSection: SectionId;
  viewModel: PomViewModel;
  speech: string;
  facingYaw: number;
  walkOffsetX: number;
  onCharacterClick: () => void;
  onQuickNavigate: (section: SectionId) => void;
}

export function CharacterGuide({
  activeSection,
  viewModel,
  speech,
  facingYaw,
  walkOffsetX,
  onCharacterClick,
  onQuickNavigate,
}: CharacterGuideProps) {
  const [minimized, setMinimized] = useState(false);

  // Only show the floating corner guide once the visitor scrolls past the Hero section
  if (activeSection === "hero") return null;

  const nextSectionMap: Record<SectionId, { id: SectionId; label: string }> = {
    hero: { id: "about", label: "About Me" },
    about: { id: "skills", label: "Skills" },
    skills: { id: "projects", label: "10 Projects" },
    projects: { id: "contact", label: "Contact" },
    contact: { id: "hero", label: "Top" },
  };

  const nextTarget = nextSectionMap[activeSection];
  const animState = clipIdToStateName(viewModel.clip);

  return (
    <aside
      data-guide-rail
      aria-label="3D Guide"
      style={{ maxWidth: "248px" }}
      className="fixed bottom-4 right-4 z-40 flex w-[232px] flex-col items-end gap-2 sm:bottom-5 sm:right-5 sm:w-[248px]"
    >
      {/* Compact High-Contrast Speech Bubble (opaque so IDE text never bleeds through) */}
      <AnimatePresence mode="wait">
        {!minimized && (
          <motion.div
            key={speech}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            style={{ maxWidth: "248px" }}
            className="w-full rounded-2xl border-2 border-[#7C3AED] bg-[#FFFFFF] p-3 text-[#241C15] shadow-[0_14px_32px_-8px_rgba(36,28,21,0.45)]"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wide text-white">
                <Sparkles className="h-2.5 w-2.5 text-[#FFE01B]" />
                {animState} • {activeSection}
              </span>
              <button
                type="button"
                onClick={() => onQuickNavigate(nextTarget.id)}
                className="shrink-0 rounded-md bg-[#FFE01B] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#241C15] transition hover:bg-[#7C3AED] hover:text-white"
              >
                → {nextTarget.label}
              </button>
            </div>
            <p className="break-words text-[11.5px] leading-snug font-medium text-[#241C15]">
              {speech}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Guide Card */}
      <div className="overflow-hidden rounded-3xl border-2 border-[#7C3AED]/45 bg-[#FFFFFF] shadow-[0_16px_36px_-10px_rgba(36,28,21,0.45)] transition-all duration-300">
        <div className="flex items-center justify-between gap-3 border-b border-[#7C3AED]/20 bg-[#F3E8FF] px-3 py-1.5">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#7C3AED] text-white">
              <Bot className="h-3 w-3" />
            </span>
            <span className="font-display text-[11px] font-bold tracking-tight text-[#241C15]">
              3D Guide
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMinimized((v) => !v)}
            aria-label={minimized ? "Expand 3D guide" : "Minimize 3D guide"}
            className="rounded-lg p-1 text-[#241C15] hover:bg-[#7C3AED]/15"
          >
            {minimized ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {!minimized && (
          <div className="p-2">
            <div className="relative h-36 w-40 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#F8F9FA_0%,#ECEEF2_75%,#E3E6EC_100%)] sm:h-40 sm:w-44">
              <CharacterController
                viewModel={viewModel}
                facingYaw={facingYaw}
                walkOffsetX={walkOffsetX}
                scale={0.86}
                active={!minimized}
                onCharacterClick={onCharacterClick}
              />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
