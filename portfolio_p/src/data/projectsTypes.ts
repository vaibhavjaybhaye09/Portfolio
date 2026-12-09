export type ProjectStage = "Production" | "Prototype" | "Learning";

export type ProjectFileKind = "markdown" | "code" | "mermaid" | "image" | "demo";

export interface ProjectNode {
  id: string;
  name: string;
  path: string;
  nodeType: "file" | "folder";
  fileKind?: ProjectFileKind;
  language?: "python" | "typescript" | "json" | "markdown" | "plaintext";
  content?: string;
  imageUrl?: string;
  demoConfig?: {
    title: string;
    mode: "scada" | "vision" | "fleet" | "agent" | "hospital" | "prn" | "rpi" | "template";
    steps: { label: string; detail: string; metric: string }[];
  };
  children?: ProjectNode[];
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  folderName: string;
  title: string;
  stage: ProjectStage;
  tagline: string;
  characterReaction: string;
  stackBadges: string[];
  previewImage: string;
  tree: ProjectNode[];
}
