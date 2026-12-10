"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, FolderCode } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { withBasePath } from "@/lib/assetPath";
import { MultiCursorTyper } from "@/components/cursors/MultiCursorTyper";
import type { PomViewModel } from "@/three/pomEngine";

const CharacterController = dynamic(
  () => import("@/three/CharacterController").then((m) => m.CharacterController),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#7C3AED] border-t-transparent" />
      </div>
    ),
  }
);

interface HeroSectionProps {
  viewModel: PomViewModel;
  onCharacterClick: () => void;
  onExploreClick?: () => void;
  onAboutClick?: () => void;
  onResumeClick?: () => void;
}

export function HeroSection({
  viewModel,
  onCharacterClick,
  onExploreClick,
  onAboutClick,
  onResumeClick,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-12 pt-24 sm:px-8 lg:px-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Plain, Fact-First Developer Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-7"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-[#F3E8FF] px-3.5 py-1 text-sm font-semibold text-[#7C3AED]">
            Automation Technix, Pune • Python Backend &amp; AI Systems
          </p>

          <div className="space-y-3">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#241C15] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Vaibhav Jaybhaye
              <span className="mt-1.5 block text-2xl font-semibold text-[#7C3AED] sm:text-3xl">
                Python, Django, Vision &amp; Agentic AI Engineer
              </span>
            </h1>

            <p className="max-w-[60ch] text-base leading-[1.65] text-[#241C15]/85 sm:text-[17px]">
              {PROFILE.heroSubheadline}
            </p>
          </div>

          {/* Multi-Cursor Real-Time Intro */}
          <MultiCursorTyper
            title="vaibhav_intro.py — Multi-Cursor Stream"
            lines={PROFILE.cursorLines}
            speedMs={32}
          />

          {/* Primary + Secondary Button Hierarchy + Clean About Link */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#projects"
              onClick={onExploreClick}
              className="btn-primary inline-flex h-12 items-center gap-2 rounded-xl px-6 font-display text-[15px] font-bold"
            >
              <FolderCode className="h-4 w-4" />
              Explore 10 Projects
            </a>

            <a
              href={withBasePath(PROFILE.resumePath)}
              download="Vaibhav_Jaybhaye_Resume.pdf"
              onClick={onResumeClick}
              className="btn-secondary inline-flex h-12 items-center gap-2 rounded-xl px-6 font-display text-[15px] font-bold"
            >
              <Download className="h-4 w-4 text-[#7C3AED]" />
              Download Resume
            </a>

            <a
              href="#about"
              onClick={onAboutClick}
              className="link-underline group font-display text-[15px] font-semibold text-[#241C15]"
            >
              About Me
              <ArrowRight className="h-4 w-4 text-[#7C3AED] transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Right: Clean 3D Animated Character + Calm Stack Chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="relative flex flex-col items-center lg:col-span-5"
        >
          <div className="relative h-[340px] w-full max-w-[420px] sm:h-[380px]">
            <CharacterController
              viewModel={viewModel}
              facingYaw={0.14}
              walkOffsetX={0}
              scale={0.94}
              active={heroInView}
              onCharacterClick={onCharacterClick}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            {PROFILE.floatingTechIcons.map((tech) => (
              <div
                key={tech.name}
                className="glass-card card-interactive flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium text-[#241C15]"
              >
                <img
                  src={withBasePath(tech.icon)}
                  alt={tech.name}
                  className="h-5 w-5 rounded"
                />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
