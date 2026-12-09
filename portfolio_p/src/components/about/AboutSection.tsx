"use client";

import { memo } from "react";
import { Award, Briefcase, Compass, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MultiCursorTyper } from "@/components/cursors/MultiCursorTyper";

export const AboutSection = memo(function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
            About • {PROFILE.location}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#241C15] sm:text-4xl">
            Background, Education &amp; Experience
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-[#241C15]/75">
          End-to-end Python backend engineering across SCADA telemetry, YOLOv8 vision, and RAG agent pipelines.
        </p>
      </div>

      {/* Summary + Multi-Cursor */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-6">
          <h3 className="font-display text-xl font-bold text-[#241C15]">
            Engineering Profile
          </h3>
          <p className="mt-3 text-base leading-[1.7] text-[#241C15]/85">
            {PROFILE.aboutIntro}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "Pune, India",
              "Python & Django",
              "YOLOv8 & OpenCV",
              "ChromaDB RAG",
              "Google ADK & MCP",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-lg border border-[#7C3AED]/20 bg-[#F3E8FF] px-3 py-1 font-mono text-xs font-semibold text-[#7C3AED]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <MultiCursorTyper
            title="about_vaibhav.md — Live Multi-Cursor Notes"
            lines={PROFILE.aboutTypingLines}
            speedMs={30}
            loopDelayMs={5200}
          />
        </div>
      </div>

      {/* Education + Experience (Flat 2-level hierarchy) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="glass-purple rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED] text-white">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-[#241C15]">
                Education
              </h3>
              <p className="text-sm text-[#7C3AED]">Academic Credentials</p>
            </div>
          </div>

          <div className="divide-y divide-[#7C3AED]/18">
            {PROFILE.education.map((edu, idx) => (
              <div
                key={edu.degree}
                className={idx === 0 ? "pb-5" : "py-5 last:pb-0"}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#241C15]">
                    {edu.degree}
                  </h4>
                  <span className="rounded-full bg-[#FFE01B] px-2.5 py-0.5 font-mono text-xs font-bold text-[#241C15]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-[15px] font-semibold text-[#7C3AED]">
                  {edu.institution}
                </p>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-[#241C15]/85">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE01B] text-[#241C15]">
              <Briefcase className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-[#241C15]">
                Professional Experience
              </h3>
              <p className="text-sm text-[#7C3AED]">
                Internship &amp; Production Engineering
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#241C15]/10">
            {PROFILE.experience.map((exp, idx) => (
              <div
                key={exp.role}
                className={idx === 0 ? "pb-5" : "py-5 last:pb-0"}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#241C15]">
                    {exp.role}
                  </h4>
                  <span className="rounded-full bg-[#7C3AED] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-[15px] font-semibold text-[#7C3AED]">
                  {exp.organization} • {exp.location}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#241C15]/85">
                  {exp.summary}
                </p>
                {exp.highlights.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5 text-[15px] leading-relaxed text-[#241C15]/85">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#241C15]/10 bg-[#F6F6F4] px-2.5 py-0.5 font-mono text-xs font-medium text-[#241C15]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Career Journey & Certifications */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED] text-white">
              <Compass className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#241C15]">
              Career Progression
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PROFILE.journey.map((step) => (
              <div
                key={step.phase}
                className="rounded-xl border border-[#241C15]/10 bg-[#F6F6F4] p-4"
              >
                <span className="rounded bg-[#FFE01B] px-2 py-0.5 font-mono text-xs font-bold text-[#241C15]">
                  PHASE {step.phase}
                </span>
                <h4 className="mt-2.5 font-display text-[15px] font-bold text-[#241C15]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#241C15]/80">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-purple rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE01B] text-[#241C15]">
              <Award className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#241C15]">
              Certifications
            </h3>
          </div>

          <div className="space-y-4">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl border border-[#7C3AED]/20 bg-white p-4"
              >
                <h4 className="font-display text-base font-bold text-[#241C15]">
                  {cert.title}
                </h4>
                <p className="mt-1 font-mono text-xs font-semibold text-[#7C3AED]">
                  {cert.issuer}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#241C15]/80">
                  {cert.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
