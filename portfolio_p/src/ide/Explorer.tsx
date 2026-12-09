"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileJson,
  FileText,
  Folder,
  FolderOpen,
  GitBranch,
  Image as ImageIcon,
  PlayCircle,
  Search,
} from "lucide-react";
import type { ProjectItem, ProjectNode, ProjectStage } from "@/data/projects";

interface ExplorerProps {
  projects: ProjectItem[];
  activeProjectId: string;
  activeFileId: string;
  onSelectProject: (project: ProjectItem) => void;
  onSelectFile: (project: ProjectItem, file: ProjectNode) => void;
  fullPage?: boolean;
}

const STAGE_STYLES: Record<ProjectStage, string> = {
  Production: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
  Prototype: "bg-[#A855F7]/25 text-[#E9D5FF] border-[#C084FC]/45",
  Learning: "bg-[#FFE01B]/20 text-[#FFE01B] border-[#FFE01B]/40",
};

function renderFileIcon(node: ProjectNode) {
  if (node.fileKind === "mermaid") {
    return <GitBranch className="h-4 w-4 shrink-0 text-[#C084FC]" />;
  }
  if (node.fileKind === "image") {
    return <ImageIcon className="h-4 w-4 shrink-0 text-emerald-300" />;
  }
  if (node.fileKind === "demo") {
    return <PlayCircle className="h-4 w-4 shrink-0 text-[#FFE01B]" />;
  }
  if (node.language === "json") {
    return <FileJson className="h-4 w-4 shrink-0 text-amber-300" />;
  }
  if (node.fileKind === "code") {
    return <FileCode2 className="h-4 w-4 shrink-0 text-sky-300" />;
  }
  return <FileText className="h-4 w-4 shrink-0 text-[#E9D5FF]" />;
}

export function Explorer({
  projects,
  activeProjectId,
  activeFileId,
  onSelectProject,
  onSelectFile,
  fullPage = false,
}: ExplorerProps) {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({
    [projects[0]?.id ?? "scada"]: true,
  });
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    "scada-arch": true,
    "scada-src": true,
    "scada-assets": true,
  });
  const [stageFilter, setStageFilter] = useState<"All" | ProjectStage>("All");
  const [searchTerm, setSearchTerm] = useState("");

  const toggleProject = (project: ProjectItem) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [project.id]: !prev[project.id],
    }));
    onSelectProject(project);
  };

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [folderId]: !prev[folderId],
    }));
  };

  const filteredProjects = projects.filter((p) => {
    const matchesStage = stageFilter === "All" || p.stage === stageFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.folderName.toLowerCase().includes(q) ||
      p.stackBadges.some((s) => s.toLowerCase().includes(q));
    return matchesStage && matchesQuery;
  });

  const renderTreeNodes = (project: ProjectItem, nodes: ProjectNode[], depth = 1) => {
    return nodes.map((node) => {
      if (node.nodeType === "folder") {
        const isOpen = !!expandedFolders[node.id];
        return (
          <div key={node.id}>
            <button
              type="button"
              onClick={() => toggleFolder(node.id)}
              style={{ paddingLeft: `${depth * 14 + 8}px` }}
              className="flex w-full items-center gap-2 rounded-lg py-1.5 pr-2 text-left text-[13.5px] text-zinc-200 transition hover:bg-[#7C3AED]/20 hover:text-white"
            >
              {isOpen ? (
                <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
              )}
              {isOpen ? (
                <FolderOpen className="h-4 w-4 shrink-0 text-[#C084FC]" />
              ) : (
                <Folder className="h-4 w-4 shrink-0 text-[#A855F7]" />
              )}
              <span className="truncate">{node.name}</span>
            </button>
            {isOpen && node.children && (
              <div>{renderTreeNodes(project, node.children, depth + 1)}</div>
            )}
          </div>
        );
      }

      const isActive = activeFileId === node.id;
      return (
        <button
          key={node.id}
          type="button"
          onClick={() => onSelectFile(project, node)}
          style={{ paddingLeft: `${depth * 14 + 22}px` }}
          className={`flex w-full items-center gap-2 rounded-lg py-2 pr-2 text-left text-[13.5px] transition ${
            isActive
              ? "bg-[#7C3AED]/45 font-semibold text-[#FFE01B] shadow-inner"
              : "text-zinc-200 hover:bg-[#7C3AED]/20 hover:text-white"
          }`}
        >
          {renderFileIcon(node)}
          <span className="truncate">{node.name}</span>
        </button>
      );
    });
  };

  return (
    <aside
      className={`font-vscode-ui flex flex-col border-b border-[#7C3AED]/30 bg-[#050507] lg:border-b-0 lg:border-r ${
        fullPage ? "h-full min-h-0" : "h-full"
      }`}
    >
      <div className="border-b border-[#7C3AED]/25 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E9D5FF]">
            Explorer • 10 Projects
          </span>
          <span className="font-vscode-code rounded bg-[#7C3AED]/35 px-2 py-0.5 text-xs font-semibold text-[#FFE01B]">
            {filteredProjects.length}/10
          </span>
        </div>

        {/* Search input */}
        <div className="relative mt-2.5">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter projects or tech..."
            className="w-full rounded-lg border border-[#7C3AED]/30 bg-[#0E0E12] py-2 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#A855F7] focus:outline-none"
          />
        </div>

        {/* Maturity filter pills */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(["All", "Production", "Prototype", "Learning"] as const).map((stage) => (
            <button
              key={stage}
              type="button"
              onClick={() => setStageFilter(stage)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                stageFilter === stage
                  ? "bg-[#7C3AED] text-[#FFE01B]"
                  : "bg-[#0E0E12] text-zinc-300 hover:text-white"
              }`}
            >
              {stage}
            </button>
          ))}
        </div>
      </div>

      {/* Folder tree */}
      <div
        className={`flex-1 space-y-1.5 overflow-y-auto p-2.5 ${
          fullPage ? "max-h-[42vh] lg:max-h-none" : "max-h-[420px] lg:max-h-[720px]"
        }`}
      >
        {filteredProjects.map((project) => {
          const isOpen = !!expandedProjects[project.id];
          const isSelectedProject = activeProjectId === project.id;

          return (
            <div key={project.id} className="rounded-xl">
              <button
                type="button"
                onClick={() => toggleProject(project)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-left transition ${
                  isSelectedProject
                    ? "bg-[#7C3AED]/30 text-white"
                    : "text-zinc-100 hover:bg-[#141418]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#C084FC]" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
                  )}
                  {isOpen ? (
                    <FolderOpen className="h-4 w-4 shrink-0 text-[#FFE01B]" />
                  ) : (
                    <Folder className="h-4 w-4 shrink-0 text-[#A855F7]" />
                  )}
                  <span className="truncate text-[13.5px] font-semibold">
                    {project.folderName}
                  </span>
                </div>
                <span
                  className={`shrink-0 rounded border px-2 py-0.5 text-[11px] font-bold ${STAGE_STYLES[project.stage]}`}
                >
                  {project.stage}
                </span>
              </button>

              {isOpen && (
                <div className="mt-0.5 space-y-0.5 pb-1">
                  {renderTreeNodes(project, project.tree, 1)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
