"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  computeMultiCursorStep,
  type CursorLineConfig,
} from "@/animations/cursorAnimations";

interface MultiCursorTyperProps {
  lines: CursorLineConfig[];
  title?: string;
  dark?: boolean;
  speedMs?: number;
  loopDelayMs?: number;
}

export function MultiCursorTyper({
  lines,
  title = "live-cursors.tsx",
  dark = false,
  speedMs = 36,
  loopDelayMs = 4500,
}: MultiCursorTyperProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [tick, setTick] = useState(0);
  const frame = computeMultiCursorStep(lines, tick);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    if (frame.done) {
      const pauseTimer = setTimeout(() => {
        setTick(0);
      }, loopDelayMs);
      return () => clearTimeout(pauseTimer);
    }

    const stepTimer = setTimeout(() => {
      setTick((t) => t + 2);
    }, Math.max(45, speedMs));

    return () => clearTimeout(stepTimer);
  }, [frame.done, isVisible, loopDelayMs, speedMs, tick]);

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden rounded-2xl border ${
        dark
          ? "border-[#7C3AED]/40 bg-[#09090B] text-[#F4F4F5]"
          : "glass-card border-[#7C3AED]/25 text-[#241C15]"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-3.5 py-2 ${
          dark
            ? "border-[#7C3AED]/30 bg-[#141418]"
            : "border-[#7C3AED]/15 bg-[#F3E8FF]/85"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFE01B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
          <span className="ml-1 font-mono text-[11px] font-semibold opacity-80">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#7C3AED]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7C3AED]">
            {lines.length} cursors active
          </span>
          <button
            type="button"
            onClick={() => setTick(0)}
            title="Replay multi-cursor typing"
            className="rounded-md p-1 opacity-75 transition hover:bg-[#7C3AED]/15 hover:opacity-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5 p-4 font-mono text-xs sm:text-[13px]">
        {lines.map((cfg, idx) => {
          const typed = frame.lines[idx] ?? "";
          const isActive = frame.activeIndices.includes(idx) || !frame.done;
          return (
            <div key={cfg.cursorName} className="flex items-start gap-2.5 leading-relaxed">
              <span className="select-none pt-0.5 text-[11px] opacity-45">
                0{idx + 1}
              </span>
              <div className="min-h-[1.5rem] flex-1 break-words">
                <span>{typed}</span>
                <span
                  className={`relative ml-0.5 inline-flex items-center align-middle ${
                    isActive ? "opacity-100" : "opacity-55"
                  }`}
                >
                  <span
                    className="inline-block h-4 w-[2.5px] animate-cursor-blink rounded-full"
                    style={{ backgroundColor: cfg.color }}
                  />
                  <span
                    className="ml-1 inline-flex items-center rounded px-1.5 py-[1px] text-[10px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: cfg.color }}
                  >
                    {cfg.cursorName}
                  </span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
