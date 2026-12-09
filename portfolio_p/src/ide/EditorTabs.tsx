"use client";

import {
  FileCode2,
  FileJson,
  FileText,
  GitBranch,
  Image as ImageIcon,
  PlayCircle,
  X,
} from "lucide-react";
import type { ProjectItem, ProjectNode } from "@/data/projects";

export interface OpenEditorTab {
  project: ProjectItem;
  file: ProjectNode;
}

interface EditorTabsProps {
  tabs: OpenEditorTab[];
  activeFileId: string;
  onSelectTab: (tab: OpenEditorTab) => void;
  onCloseTab: (fileId: string) => void;
}

function TabIcon({ file }: { file: ProjectNode }) {
  if (file.fileKind === "mermaid") return <GitBranch className="h-4 w-4 text-[#C084FC]" />;
  if (file.fileKind === "image") return <ImageIcon className="h-4 w-4 text-emerald-300" />;
  if (file.fileKind === "demo") return <PlayCircle className="h-4 w-4 text-[#FFE01B]" />;
  if (file.language === "json") return <FileJson className="h-4 w-4 text-amber-300" />;
  if (file.fileKind === "code") return <FileCode2 className="h-4 w-4 text-sky-300" />;
  return <FileText className="h-4 w-4 text-[#E9D5FF]" />;
}

export function EditorTabs({
  tabs,
  activeFileId,
  onSelectTab,
  onCloseTab,
}: EditorTabsProps) {
  const activeTab = tabs.find((t) => t.file.id === activeFileId);

  return (
    <div className="font-vscode-ui border-b border-[#7C3AED]/30 bg-[#09090B]">
      {/* Tab strip */}
      <div className="flex items-center overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.file.id === activeFileId;
          return (
            <div
              key={tab.file.id}
              className={`group flex shrink-0 items-center gap-2.5 border-r border-[#7C3AED]/20 px-4 py-3 text-[13.5px] transition ${
                isActive
                  ? "border-t-2 border-t-[#FFE01B] bg-[#000000] font-semibold text-[#FFE01B]"
                  : "text-zinc-300 hover:bg-[#141418] hover:text-white"
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectTab(tab)}
                className="flex items-center gap-2"
              >
                <TabIcon file={tab.file} />
                <span className="font-vscode-code rounded bg-[#7C3AED]/35 px-1.5 py-0.5 text-[11px] text-[#E9D5FF]">
                  {tab.project.indexLabel}
                </span>
                <span>{tab.file.name}</span>
              </button>
              {tabs.length > 1 && (
                <button
                  type="button"
                  aria-label={`Close ${tab.file.name}`}
                  onClick={() => onCloseTab(tab.file.id)}
                  className="rounded p-0.5 opacity-65 hover:bg-[#7C3AED]/35 hover:text-white hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Breadcrumbs */}
      {activeTab && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#7C3AED]/15 bg-[#050507] px-5 py-2 text-[13px] text-zinc-300">
          <div className="truncate">
            vaibhav-portfolio /{" "}
            <span className="font-medium text-[#E9D5FF]">
              {activeTab.file.path.replaceAll("/", " / ")}
            </span>
          </div>
          <span className="rounded bg-[#7C3AED]/30 px-2.5 py-0.5 text-xs font-semibold text-[#C084FC]">
            {activeTab.project.stage}
          </span>
        </div>
      )}
    </div>
  );
}
