"use client";

import { memo } from "react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/skills";
import { withBasePath } from "@/lib/assetPath";

interface SkillsSectionProps {
  onHoverSkillCategory?: (category: SkillCategory) => void;
}

export const SkillsSection = memo(function SkillsSection({
  onHoverSkillCategory,
}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
            Technical Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#241C15] sm:text-4xl">
            Core Skills &amp; Tools
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-[#241C15]/75">
          Hover or tap a card to see how each stack powers my industrial IoT, vision, and agentic systems.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            onMouseEnter={() => onHoverSkillCategory?.(category)}
            onClick={() => onHoverSkillCategory?.(category)}
            className="glass-card card-interactive cursor-pointer rounded-2xl p-6"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/20 bg-[#F3E8FF] p-2">
                <img
                  src={withBasePath(category.icon)}
                  alt={category.title}
                  className="h-7 w-7"
                />
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C3AED]">
                  {category.accentTag}
                </span>
                <h3 className="font-display text-lg font-bold text-[#241C15]">
                  {category.title}
                </h3>
              </div>
            </div>

            <p className="mt-3 text-[15px] leading-relaxed text-[#241C15]/75">
              {category.subtitle}
            </p>

            <div className="mt-4 divide-y divide-[#241C15]/8 border-t border-[#241C15]/8">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-3 py-2.5 last:pb-0"
                >
                  <div>
                    <div className="font-display text-[15px] font-bold text-[#241C15]">
                      {item.name}
                    </div>
                    <div className="text-sm text-[#241C15]/70">
                      {item.detail}
                    </div>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded-full bg-[#F3E8FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7C3AED]">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});
