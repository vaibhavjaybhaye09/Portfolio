"use client";

import { useCallback, useRef } from "react";
import { Navbar } from "@/components/hero/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { CharacterGuide } from "@/components/character/CharacterGuide";
import { useScrollSection, type SectionId } from "@/hooks/useScrollSection";
import { useCharacterMovement } from "@/hooks/useCharacterMovement";
import type { SkillCategory } from "@/data/skills";
import type { ProjectItem, ProjectNode } from "@/data/projects";

export default function PortfolioPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { activeSection } = useScrollSection();
  const {
    viewModel,
    speech,
    facingYaw,
    walkOffsetX,
    triggerReaction,
    cycleClickReaction,
  } = useCharacterMovement(activeSection);

  const handleQuickNavigate = useCallback(
    (section: SectionId) => {
      triggerReaction("Walk", `Walking to ${section.toUpperCase()}...`, 900);
      const target = document.getElementById(section);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [triggerReaction]
  );

  const handleHoverSkill = useCallback(
    (category: SkillCategory) => {
      triggerReaction("Idea", `${category.title}: ${category.guideTip}`, 4500);
    },
    [triggerReaction]
  );

  const handleProjectInspect = useCallback(
    (project: ProjectItem, file?: ProjectNode) => {
      const fileHint = file ? ` • ${file.name}` : "";
      const anim =
        file?.fileKind === "mermaid" || file?.fileKind === "demo"
          ? "Idea"
          : file?.fileKind === "image"
          ? "Sit"
          : "Think";
      triggerReaction(
        anim,
        `${project.indexLabel}. ${project.title}${fileHint} (${project.stage})`,
        5500
      );
    },
    [triggerReaction]
  );

  const handleExploreClick = useCallback(() => {
    triggerReaction("Walk", "Walking to the 10-project VS Code IDE!", 1400);
  }, [triggerReaction]);

  const handleAboutClick = useCallback(() => {
    triggerReaction("Think", "Checking Vaibhav's education & experience.", 1400);
  }, [triggerReaction]);

  const handleResumeClick = useCallback(() => {
    triggerReaction("Dance", "Downloading Vaibhav Jaybhaye's Resume PDF!", 3500);
  }, [triggerReaction]);

  const handleFormInteract = useCallback(() => {
    triggerReaction(
      "Dance",
      "Message sent straight to jaybhayevaibhav162@gmail.com!",
      5500
    );
  }, [triggerReaction]);

  return (
    <div ref={rootRef} className="relative min-h-screen">
      <div aria-hidden="true" className="portfolio-bg-layer" />
      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection
          viewModel={viewModel}
          onCharacterClick={cycleClickReaction}
          onExploreClick={handleExploreClick}
          onAboutClick={handleAboutClick}
          onResumeClick={handleResumeClick}
        />

        <AboutSection />
        <SkillsSection onHoverSkillCategory={handleHoverSkill} />
        <ProjectsSection onProjectInspect={handleProjectInspect} />
        <ContactSection onFormInteract={handleFormInteract} />
      </main>

      <CharacterGuide
        activeSection={activeSection}
        viewModel={viewModel}
        speech={speech}
        facingYaw={facingYaw}
        walkOffsetX={walkOffsetX}
        onCharacterClick={cycleClickReaction}
        onQuickNavigate={handleQuickNavigate}
      />
    </div>
  );
}
