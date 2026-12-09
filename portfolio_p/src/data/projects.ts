import { PROJECTS_PART_1 } from "./projectsPart1";
import { PROJECTS_PART_2 } from "./projectsPart2";
import type { ProjectItem, ProjectNode } from "./projectsTypes";

export type { ProjectItem, ProjectNode, ProjectStage, ProjectFileKind } from "./projectsTypes";

export const PROJECTS: ProjectItem[] = [...PROJECTS_PART_1, ...PROJECTS_PART_2];

export function flattenFiles(nodes: ProjectNode[]): ProjectNode[] {
  const files: ProjectNode[] = [];
  for (const node of nodes) {
    if (node.nodeType === "file") {
      files.push(node);
    } else if (node.children) {
      files.push(...flattenFiles(node.children));
    }
  }
  return files;
}
