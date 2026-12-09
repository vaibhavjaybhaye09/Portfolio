"use client";

import { POM_STATES, POM_TINTS, type PomStateName } from "./pomEngine";

export { POM_STATES, POM_TINTS, type PomStateName };

export function stateNameToClipId(name: PomStateName): number {
  return POM_STATES.find((s) => s.label === name)?.id ?? 1;
}

export function clipIdToStateName(clipId: number): PomStateName {
  return POM_STATES.find((s) => s.id === clipId)?.label ?? "Hello";
}
