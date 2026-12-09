"use client";

import { useEffect, useRef, useState } from "react";

export type SectionId = "hero" | "about" | "skills" | "projects" | "contact";

export const SECTION_ORDER: SectionId[] = [
  "hero",
  "about",
  "skills",
  "projects",
  "contact",
];

export function useScrollSection() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const activeRef = useRef<SectionId>("hero");

  useEffect(() => {
    let rafId: number | null = null;

    const evaluate = () => {
      rafId = null;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      // Update progress bar directly on GPU layer without React re-render
      const bar = document.getElementById("scroll-progress-bar");
      if (bar) {
        bar.style.transform = `scaleX(${progress})`;
      }

      const viewportAnchor = window.innerHeight * 0.36;
      let current: SectionId = "hero";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportAnchor) {
          current = id;
        }
      }

      if (current !== activeRef.current) {
        activeRef.current = current;
        setActiveSection(current);
      }
    };

    const scheduleCheck = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, []);

  return { activeSection };
}
