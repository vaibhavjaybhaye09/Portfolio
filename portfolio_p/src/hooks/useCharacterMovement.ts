"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SectionId } from "./useScrollSection";
import {
  POM_STATES,
  type PomStateName,
  type PomViewModel,
} from "@/three/pomEngine";
import { clipIdToStateName, stateNameToClipId } from "@/three/CharacterAnimations";

export type CharacterAnimState = PomStateName;

const SECTION_DEFAULT_SPEECH: Record<
  SectionId,
  { anim: PomStateName; speech: string; yaw: number; x: number }
> = {
  hero: {
    anim: "Hello",
    speech: "Hey! Scroll down to explore Vaibhav's skills & 10 IDE projects.",
    yaw: 0.14,
    x: 0,
  },
  about: {
    anim: "Think",
    speech: "ITpreneur Pune 8-mo internship -> Python Backend Dev @ Automation Technix.",
    yaw: -0.2,
    x: -0.12,
  },
  skills: {
    anim: "Idea",
    speech: "Hover any skill card: Django DRF, FastAPI, YOLOv8, RAG & MCP!",
    yaw: -0.28,
    x: 0.12,
  },
  projects: {
    anim: "Think",
    speech: "Open any of the 10 IDE folders for code, diagrams & demos.",
    yaw: -0.32,
    x: -0.12,
  },
  contact: {
    anim: "Hello",
    speech: "Let's collaborate! Download resume or send a quick message.",
    yaw: 0.12,
    x: 0,
  },
};

const CLICK_REACTION_CYCLE: { anim: PomStateName; speech: string }[] = [
  { anim: "Hello", speech: "Hello! Nice to meet you — click me again for another move!" },
  { anim: "Idea", speech: "Aha! Check out the 10 full-stack & AI projects in the IDE below!" },
  { anim: "Dance", speech: "Woohoo! Always excited to build Python, Vision & Agentic AI systems." },
  { anim: "Shy", speech: "Aww, thanks for visiting Vaibhav's portfolio!" },
  { anim: "Yawn", speech: "Whew! Shipping production IoT & ETL pipelines all day — quick stretch!" },
  { anim: "Sit", speech: "Taking a breather — go ahead and browse the code tabs anytime." },
];

export function useCharacterMovement(activeSection: SectionId) {
  const [viewModel, setViewModel] = useState<PomViewModel>({
    clip: 1, // Starts in Hello on initial open
    tint: 0, // Violet matching portfolio theme
    xray: 0,
    speed: 1,
    orbit: 0,
  });
  const [speech, setSpeech] = useState<string>(SECTION_DEFAULT_SPEECH.hero.speech);
  const [facingYaw, setFacingYaw] = useState<number>(0.14);
  const [walkOffsetX, setWalkOffsetX] = useState<number>(0);

  const prevSectionRef = useRef<SectionId>(activeSection);
  const walkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const overrideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickIdxRef = useRef<number>(0);

  const setClipByName = useCallback((state: PomStateName) => {
    const clipId = stateNameToClipId(state);
    setViewModel((prev) => (prev.clip === clipId ? prev : { ...prev, clip: clipId }));
  }, []);

  // Scroll-driven movement: Walk briefly between sections, then play section's action
  useEffect(() => {
    if (prevSectionRef.current === activeSection) return;
    prevSectionRef.current = activeSection;

    if (walkTimerRef.current) clearTimeout(walkTimerRef.current);
    if (overrideTimerRef.current) clearTimeout(overrideTimerRef.current);

    const config = SECTION_DEFAULT_SPEECH[activeSection];
    setClipByName("Walk");
    setSpeech(`Walking to ${activeSection.toUpperCase()}...`);
    setFacingYaw(config.yaw);
    setWalkOffsetX(config.x);

    walkTimerRef.current = setTimeout(() => {
      setClipByName(config.anim);
      setSpeech(config.speech);
    }, 750);

    return () => {
      if (walkTimerRef.current) clearTimeout(walkTimerRef.current);
    };
  }, [activeSection, setClipByName]);

  const triggerReaction = useCallback(
    (nextAnim: PomStateName, nextSpeech: string, holdMs = 5000) => {
      if (walkTimerRef.current) clearTimeout(walkTimerRef.current);
      if (overrideTimerRef.current) clearTimeout(overrideTimerRef.current);

      setClipByName(nextAnim);
      setSpeech(nextSpeech);

      if (holdMs > 0) {
        overrideTimerRef.current = setTimeout(() => {
          const fallback = SECTION_DEFAULT_SPEECH[prevSectionRef.current];
          setClipByName(fallback.anim);
          setSpeech(fallback.speech);
        }, holdMs);
      }
    },
    [setClipByName]
  );

  const cycleClickReaction = useCallback(() => {
    clickIdxRef.current = (clickIdxRef.current + 1) % CLICK_REACTION_CYCLE.length;
    const next = CLICK_REACTION_CYCLE[clickIdxRef.current];
    triggerReaction(next.anim, next.speech, 4200);
  }, [triggerReaction]);

  useEffect(() => {
    return () => {
      if (walkTimerRef.current) clearTimeout(walkTimerRef.current);
      if (overrideTimerRef.current) clearTimeout(overrideTimerRef.current);
    };
  }, []);

  const animState = clipIdToStateName(viewModel.clip);

  return {
    viewModel,
    animState,
    speech,
    facingYaw,
    walkOffsetX,
    availableStates: POM_STATES,
    triggerReaction,
    cycleClickReaction,
  };
}
