"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { Eye, Play, RotateCcw, Sparkles } from "lucide-react";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="font-vscode-code flex h-[640px] items-center justify-center bg-[#000000] text-sm text-[#E9D5FF]">
      Loading Monaco Code Editor...
    </div>
  ),
});

interface CodeEditorPaneProps {
  fileId: string;
  code: string;
  language: string;
  fullPage?: boolean;
}

export function CodeEditorPane({
  fileId,
  code,
  language,
  fullPage = false,
}: CodeEditorPaneProps) {
  const [typingMode, setTypingMode] = useState(true);
  const [plainMode, setPlainMode] = useState(false);
  const [charCount, setCharCount] = useState(code.length);

  // Reset and start typing animation whenever file changes or replay clicked
  useEffect(() => {
    if (!typingMode) {
      setCharCount(code.length);
      return;
    }

    setCharCount(0);
    const stepSize = Math.max(4, Math.ceil(code.length / 55));
    const timer = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= code.length) {
          clearInterval(timer);
          return code.length;
        }
        return Math.min(code.length, prev + stepSize);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [fileId, code, typingMode]);

  const monacoOptions = useMemo(
    () => ({
      readOnly: true,
      minimap: { enabled: false },
      fontSize: 15,
      fontFamily:
        "'Cascadia Code', 'Consolas', var(--font-jetbrains), ui-monospace, monospace",
      fontLigatures: true,
      lineHeight: 25,
      letterSpacing: 0.2,
      scrollBeyondLastLine: false,
      wordWrap: "on" as const,
      padding: { top: 18, bottom: 18 },
      automaticLayout: true,
    }),
    []
  );

  const displayedCode = useMemo(() => {
    return typingMode ? code.slice(0, charCount) : code;
  }, [code, charCount, typingMode]);

  const progressPct = code.length > 0 ? Math.round((charCount / code.length) * 100) : 100;
  const isTyping = typingMode && charCount < code.length;

  return (
    <div
      className={`font-vscode-ui flex flex-col bg-[#000000] ${
        fullPage ? "min-h-0 flex-1" : "h-full"
      }`}
    >
      {/* Multi-Cursor & Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7C3AED]/25 bg-[#09090B] px-5 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#7C3AED]/35 px-2.5 py-1 font-semibold text-[#FFE01B]">
            <Sparkles className="h-3.5 w-3.5" />
            Read-Only Monaco
          </span>
          <span className="font-vscode-code inline-flex items-center gap-1.5 rounded-md bg-[#A855F7]/20 px-2.5 py-1 text-[#E9D5FF]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFE01B]" />
            vaibhav.py
          </span>
          <span className="font-vscode-code hidden items-center gap-1.5 rounded-md bg-emerald-500/20 px-2.5 py-1 text-emerald-300 sm:inline-flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            agent_mcp
          </span>
          {isTyping && (
            <span className="font-vscode-code text-xs text-[#C084FC]">
              Streaming {progressPct}%
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTypingMode(true);
              setCharCount(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/35 bg-[#141418] px-3 py-1.5 text-xs font-medium text-[#E9D5FF] transition hover:bg-[#7C3AED]/35"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Typing
          </button>
          <button
            type="button"
            onClick={() => setTypingMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/35 bg-[#7C3AED]/35 px-3 py-1.5 text-xs font-semibold text-[#FFE01B] transition hover:bg-[#7C3AED]/55"
          >
            {typingMode ? (
              <>
                <Eye className="h-3.5 w-3.5" /> Show Instant
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Live Type
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setPlainMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/35 bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#7C3AED]/35"
          >
            {plainMode ? "Monaco View" : "Plain View"}
          </button>
        </div>
      </div>

      {/* Monaco Editor / Plain Code Fallback */}
      <div className={fullPage ? "min-h-0 flex-1" : "min-h-[640px] flex-1"}>
        {plainMode ? (
          <pre
            className={`font-vscode-code overflow-auto bg-[#000000] p-6 text-[15px] leading-7 text-[#F4F4F5] ${
              fullPage ? "h-full" : "h-[640px]"
            }`}
          >
            {displayedCode}
          </pre>
        ) : (
          <MonacoEditor
            height={fullPage ? "100%" : "640px"}
            language={language}
            value={displayedCode}
            theme="vs-dark"
            beforeMount={(monaco) => {
              monaco.editor.defineTheme("vaibhav-purple", {
                base: "vs-dark",
                inherit: true,
                rules: [
                  { token: "comment", foreground: "9CA3AF", fontStyle: "italic" },
                  { token: "keyword", foreground: "C084FC", fontStyle: "bold" },
                  { token: "string", foreground: "FDE047" },
                  { token: "number", foreground: "67E8F9" },
                ],
                colors: {
                  "editor.background": "#000000",
                  "editor.lineHighlightBackground": "#111116",
                  "editorLineNumber.foreground": "#7E6BA8",
                  "editorLineNumber.activeForeground": "#FFE01B",
                },
              });
            }}
            onMount={(_, monaco) => {
              monaco.editor.setTheme("vaibhav-purple");
            }}
            options={monacoOptions}
          />
        )}
      </div>
    </div>
  );
}
