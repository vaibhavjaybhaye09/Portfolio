"use client";

import { useMemo, useState } from "react";
import { Code2, FileText, FolderTree, GitBranch, Image as ImageIcon, Layers, PlayCircle, Terminal } from "lucide-react";
import {
  PROJECTS,
  flattenFiles,
  type ProjectItem,
  type ProjectNode,
} from "@/data/projects";
import { Explorer } from "./Explorer";
import { EditorTabs, type OpenEditorTab } from "./EditorTabs";
import { CodeEditorPane } from "./Editor";
import { ProjectPreview } from "./ProjectPreview";

interface IDEWorkspaceProps {
  onProjectInspect?: (project: ProjectItem, file?: ProjectNode) => void;
  fullWidth?: boolean;
}

export function IDEWorkspace({
  onProjectInspect,
  fullWidth = false,
}: IDEWorkspaceProps) {
  const initialProject = PROJECTS[0];
  const initialFile = flattenFiles(initialProject.tree)[0];

  const [activeProject, setActiveProject] = useState<ProjectItem>(initialProject);
  const [openTabs, setOpenTabs] = useState<OpenEditorTab[]>([
    { project: initialProject, file: initialFile },
  ]);
  const [activeFileId, setActiveFileId] = useState<string>(initialFile.id);
  const [mobileExplorerOpen, setMobileExplorerOpen] = useState<boolean>(true);

  const activeTab = useMemo(() => {
    return openTabs.find((t) => t.file.id === activeFileId) ?? openTabs[0];
  }, [activeFileId, openTabs]);

  const handleOpenFile = (project: ProjectItem, file: ProjectNode) => {
    setActiveProject(project);
    setActiveFileId(file.id);
    setOpenTabs((prev) => {
      if (prev.some((t) => t.file.id === file.id)) return prev;
      return [...prev.slice(-6), { project, file }];
    });
    onProjectInspect?.(project, file);
  };

  const handleSelectProject = (project: ProjectItem) => {
    setActiveProject(project);
    const firstFile = flattenFiles(project.tree)[0];
    if (firstFile) {
      setActiveFileId(firstFile.id);
      setOpenTabs((prev) => {
        if (prev.some((t) => t.file.id === firstFile.id)) return prev;
        return [...prev.slice(-6), { project, file: firstFile }];
      });
    }
    onProjectInspect?.(project, firstFile);
  };

  const handleCloseTab = (fileId: string) => {
    setOpenTabs((prev) => {
      const next = prev.filter((t) => t.file.id !== fileId);
      if (next.length === 0) return prev;
      if (activeFileId === fileId) {
        const last = next[next.length - 1];
        setActiveFileId(last.file.id);
        setActiveProject(last.project);
      }
      return next;
    });
  };

  const projectFiles = useMemo(() => flattenFiles(activeProject.tree), [activeProject]);

  const quickJump = (predicate: (f: ProjectNode) => boolean) => {
    const found = projectFiles.find(predicate);
    if (found) handleOpenFile(activeProject, found);
  };

  return (
    <div
      className={`glass-ide font-vscode-ui w-full overflow-hidden text-zinc-100 ${
        fullWidth ? "rounded-2xl" : "rounded-3xl"
      }`}
    >
      {/* VS Code Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7C3AED]/35 bg-[#09090B] px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#EF4444]" />
            <span className="h-3 w-3 rounded-full bg-[#FFE01B]" />
            <span className="h-3 w-3 rounded-full bg-[#22C55E]" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-[#E9D5FF]">
            Visual Studio Code — vaibhav-portfolio (10 Projects)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileExplorerOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/40 bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#FFE01B] lg:hidden"
          >
            <FolderTree className="h-4 w-4" />
            {mobileExplorerOpen ? "Hide Explorer" : "Show Explorer"}
          </button>
          <span className="hidden rounded-full bg-[#7C3AED]/45 px-3.5 py-1 text-xs font-semibold text-[#FFE01B] sm:inline-block">
            Active: {activeProject.indexLabel}. {activeProject.title}
          </span>
        </div>
      </div>

      {/* Quick 8-Deliverable Action Ribbon for Active Project */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7C3AED]/25 bg-[#050507] px-5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Quick Jump:
          </span>
          <button
            type="button"
            onClick={() => quickJump((f) => f.name === "README.md")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-[#E9D5FF] hover:bg-[#7C3AED]/45"
          >
            <FileText className="h-3.5 w-3.5" /> README
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.fileKind === "mermaid")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-[#C084FC] hover:bg-[#7C3AED]/45"
          >
            <GitBranch className="h-3.5 w-3.5" /> Architecture
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.name === "workflow.md")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-[#E9D5FF] hover:bg-[#7C3AED]/45"
          >
            <Layers className="h-3.5 w-3.5" /> Workflow
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.name === "technology.json")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-amber-300 hover:bg-[#7C3AED]/45"
          >
            <Terminal className="h-3.5 w-3.5" /> Tech
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.fileKind === "code" && f.language !== "json")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-sky-300 hover:bg-[#7C3AED]/45"
          >
            <Code2 className="h-3.5 w-3.5" /> Code
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.fileKind === "image")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-emerald-300 hover:bg-[#7C3AED]/45"
          >
            <ImageIcon className="h-3.5 w-3.5" /> Screenshots
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.fileKind === "demo")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-[#FFE01B] hover:bg-[#7C3AED]/45"
          >
            <PlayCircle className="h-3.5 w-3.5" /> Demo
          </button>
          <button
            type="button"
            onClick={() => quickJump((f) => f.name === "CONTRIBUTION.md")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#141418] px-3 py-1.5 text-[13px] font-medium text-[#E9D5FF] hover:bg-[#7C3AED]/45"
          >
            <FileText className="h-3.5 w-3.5" /> Contribution
          </button>
        </div>
      </div>

      {/* Main Split Body */}
      <div className="grid lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className={`${mobileExplorerOpen ? "block" : "hidden"} lg:block`}>
          <Explorer
            projects={PROJECTS}
            activeProjectId={activeProject.id}
            activeFileId={activeTab?.file.id ?? ""}
            onSelectProject={handleSelectProject}
            onSelectFile={handleOpenFile}
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <EditorTabs
            tabs={openTabs}
            activeFileId={activeTab?.file.id ?? ""}
            onSelectTab={(tab) => {
              setActiveFileId(tab.file.id);
              setActiveProject(tab.project);
              onProjectInspect?.(tab.project, tab.file);
            }}
            onCloseTab={handleCloseTab}
          />

          <div className="flex-1">
            {activeTab?.file.fileKind === "code" ? (
              <CodeEditorPane
                fileId={activeTab.file.id}
                code={activeTab.file.content ?? ""}
                language={activeTab.file.language ?? "python"}
              />
            ) : (
              activeTab && (
                <ProjectPreview
                  project={activeTab.project}
                  file={activeTab.file}
                />
              )
            )}
          </div>
        </div>
      </div>

      {/* VS Code Bottom Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#7C3AED]/35 bg-[#7C3AED] px-5 py-2 text-xs font-semibold text-[#FFE01B]">
        <div className="flex items-center gap-3">
          <span>main*</span>
          <span>Stage: {activeProject.stage}</span>
          <span className="hidden sm:inline">
            Stack: {activeProject.stackBadges.slice(0, 4).join(" • ")}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span>{activeTab?.file.fileKind?.toUpperCase() ?? "VIEW"}</span>
          <span>UTF-8</span>
        </div>
      </div>
    </div>
  );
}
