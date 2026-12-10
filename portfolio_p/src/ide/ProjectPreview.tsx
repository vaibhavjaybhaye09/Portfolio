"use client";

import { useEffect, useId, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  CheckCircle2,
  Code2,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ProjectItem, ProjectNode } from "@/data/projects";
import { withBasePath } from "@/lib/assetPath";

interface ProjectPreviewProps {
  project: ProjectItem;
  file: ProjectNode;
  fullPage?: boolean;
}

function MermaidDiagramViewer({
  code,
  fullPage = false,
}: {
  code: string;
  fullPage?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showRaw, setShowRaw] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          securityLevel: "loose",
          themeVariables: {
            primaryColor: "#7C3AED",
            primaryTextColor: "#FFE01B",
            primaryBorderColor: "#C084FC",
            lineColor: "#A855F7",
            secondaryColor: "#111116",
            tertiaryColor: "#18181B",
            fontSize: "15px",
            fontFamily: "'Segoe UI', var(--font-inter), sans-serif",
          },
        });

        const { svg } = await mermaid.render(`mmd-${uid}-${Date.now()}`, code);
        if (!cancelled) {
          setSvgMarkup(svg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unable to render diagram");
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [code, uid]);

  return (
    <div
      className={`font-vscode-ui flex flex-col bg-[#000000] ${
        fullPage ? "min-h-0 flex-1" : "h-full"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7C3AED]/25 bg-[#09090B] px-5 py-2.5">
        <div className="flex items-center gap-2 text-sm font-medium text-[#E9D5FF]">
          <GitBranch className="h-4 w-4 text-[#C084FC]" />
          <span>Mermaid Architecture Diagram</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
            className="rounded-lg border border-[#7C3AED]/35 bg-[#141418] p-2 text-zinc-200 hover:bg-[#7C3AED]/35"
            title="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
            className="rounded-lg border border-[#7C3AED]/35 bg-[#141418] p-2 text-zinc-200 hover:bg-[#7C3AED]/35"
            title="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowRaw((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/35 bg-[#7C3AED]/35 px-3 py-1.5 text-xs font-semibold text-[#FFE01B] hover:bg-[#7C3AED]/55"
          >
            <Code2 className="h-3.5 w-3.5" />
            {showRaw ? "Diagram View" : "Raw .mmd"}
          </button>
        </div>
      </div>

      <div className={`flex-1 overflow-auto p-6 ${fullPage ? "min-h-0" : "min-h-[640px]"}`}>
        {showRaw ? (
          <pre className="font-vscode-code rounded-2xl border border-[#7C3AED]/30 bg-[#09090B] p-5 text-[15px] leading-7 text-[#F4F4F5]">
            {code}
          </pre>
        ) : error ? (
          <div className="space-y-3">
            <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-sm text-amber-200">
              Diagram preview fallback: {error}
            </div>
            <pre className="font-vscode-code rounded-xl border border-[#7C3AED]/30 bg-[#09090B] p-5 text-[15px] leading-7 text-[#F4F4F5]">
              {code}
            </pre>
          </div>
        ) : svgMarkup ? (
          <div
            className="flex min-h-[480px] items-center justify-center rounded-2xl border border-[#7C3AED]/25 bg-[#060608] p-6"
            style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="flex h-64 items-center justify-center text-sm text-[#E9D5FF]">
            Rendering Mermaid architecture...
          </div>
        )}
      </div>
    </div>
  );
}

function InteractiveDemoViewer({
  file,
  fullPage = false,
}: {
  file: ProjectNode;
  fullPage?: boolean;
}) {
  const demo = file.demoConfig;
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setActiveStep(0);
    setPlaying(true);
  }, [file.id]);

  useEffect(() => {
    if (!playing || !demo) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % demo.steps.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [demo, playing]);

  if (!demo) return null;

  return (
    <div
      className={`font-vscode-ui flex flex-col bg-[#000000] p-6 sm:p-8 ${
        fullPage ? "min-h-0 flex-1 overflow-y-auto" : "min-h-[640px]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7C3AED]/30 pb-4">
        <div>
          <span className="rounded-full bg-[#7C3AED]/35 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFE01B]">
            Interactive Execution Demo
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-white">
            {demo.title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-[#FFE01B] hover:bg-[#6B21A8]"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveStep(0);
              setPlaying(true);
            }}
            className="rounded-xl border border-[#7C3AED]/40 bg-[#141418] p-2.5 text-zinc-200 hover:bg-[#7C3AED]/30"
            title="Restart simulation"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Step pipeline cards */}
      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        {demo.steps.map((step, idx) => {
          const isCurrent = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => {
                setActiveStep(idx);
                setPlaying(false);
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                isCurrent
                  ? "border-[#FFE01B] bg-[#7C3AED]/30 shadow-lg shadow-[#7C3AED]/25"
                  : isPassed
                  ? "border-emerald-400/35 bg-[#0E0E12]"
                  : "border-[#7C3AED]/25 bg-[#09090B] opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#FFE01B]">
                  <CheckCircle2
                    className={`h-4 w-4 ${
                      isCurrent ? "text-[#FFE01B]" : isPassed ? "text-emerald-400" : "text-zinc-500"
                    }`}
                  />
                  0{idx + 1}. {step.label}
                </span>
                <span className="font-vscode-code rounded-md bg-[#000000] px-2.5 py-0.5 text-xs font-bold text-[#C084FC]">
                  {step.metric}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-100">
                {step.detail}
              </p>
            </button>
          );
        })}
      </div>

      {/* Simulated Terminal Stream */}
      <div className="font-vscode-code mt-6 rounded-2xl border border-[#7C3AED]/30 bg-[#050507] p-5 text-[13.5px] leading-relaxed text-zinc-100">
        <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
          Live Runtime Event Log
        </div>
        <div className="space-y-2">
          {demo.steps.slice(0, activeStep + 1).map((step, i) => (
            <div key={step.label} className="flex items-center justify-between gap-3">
              <span>
                <span className="text-emerald-400">[STEP 0{i + 1}]</span>{" "}
                <span className="text-[#FFE01B]">{step.label}:</span> {step.detail}
              </span>
              <span className="shrink-0 text-[#C084FC]">{step.metric}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({
  project,
  file,
  fullPage = false,
}: ProjectPreviewProps) {
  if (file.fileKind === "mermaid") {
    return <MermaidDiagramViewer code={file.content ?? ""} fullPage={fullPage} />;
  }

  if (file.fileKind === "image") {
    return (
      <div
        className={`font-vscode-ui flex flex-col bg-[#000000] p-6 sm:p-8 ${
          fullPage ? "min-h-0 flex-1 overflow-y-auto" : "min-h-[640px]"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-[#FFE01B]">
              {project.title} — UI &amp; System Visual
            </h3>
            <p className="font-vscode-code text-xs text-zinc-400">{file.path}</p>
          </div>
          <span className="rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/25 px-3.5 py-1 text-xs font-semibold text-[#E9D5FF]">
            {project.stage}
          </span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#7C3AED]/35 bg-[#09090B] p-4">
          <img
            src={withBasePath(file.imageUrl ?? project.previewImage)}
            alt={`${project.title} preview`}
            className="mx-auto w-full max-w-5xl rounded-xl"
          />
        </div>
      </div>
    );
  }

  if (file.fileKind === "demo") {
    return <InteractiveDemoViewer file={file} fullPage={fullPage} />;
  }

  return (
    <div
      className={`font-vscode-ui bg-[#000000] p-6 sm:p-8 ${
        fullPage ? "min-h-0 flex-1 overflow-y-auto" : "min-h-[640px]"
      }`}
    >
      <div className="ide-markdown max-w-5xl">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {file.content ?? ""}
        </ReactMarkdown>
      </div>
    </div>
  );
}
