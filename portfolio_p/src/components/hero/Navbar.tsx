"use client";

import { Download, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { withBasePath } from "@/lib/assetPath";
import type { SectionId } from "@/hooks/useScrollSection";

interface NavbarProps {
  activeSection: SectionId;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ activeSection }: NavbarProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#241C15]/12 bg-[#F6F6F4]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#241C15]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7C3AED] text-[#FFE01B]">
            <Terminal className="h-4 w-4" />
          </span>
          <span>
            {PROFILE.shortName}
            <span className="text-[#7C3AED]">.dev</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[15px] font-medium transition-colors ${
                  active
                    ? "text-[#241C15]"
                    : "text-[#241C15]/70 hover:text-[#241C15]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#7C3AED] transition-transform duration-150 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <a
          href={withBasePath(PROFILE.resumePath)}
          download="Vaibhav_Jaybhaye_Resume.pdf"
          className="btn-primary inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-bold"
        >
          <Download className="h-4 w-4" />
          <span>Download Resume</span>
        </a>
      </nav>

      {/* Scroll progress line */}
      <div className="h-[2px] w-full bg-[#241C15]/8">
        <div
          id="scroll-progress-bar"
          className="h-full w-full origin-left bg-[#7C3AED] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
