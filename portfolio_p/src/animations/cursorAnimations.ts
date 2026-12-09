export interface CursorLineConfig {
  cursorName: string;
  color: string;
  text: string;
}

export interface MultiCursorFrame {
  lines: string[];
  activeIndices: number[];
  done: boolean;
}

export function computeMultiCursorStep(
  configs: CursorLineConfig[],
  tick: number
): MultiCursorFrame {
  const lines = configs.map((cfg, idx) => {
    const startOffset = idx * 6;
    const localTick = Math.max(0, tick - startOffset);
    const charCount = Math.min(cfg.text.length, localTick);
    return cfg.text.slice(0, charCount);
  });

  const activeIndices = configs
    .map((cfg, idx) => {
      const startOffset = idx * 6;
      const localTick = tick - startOffset;
      return localTick >= 0 && localTick <= cfg.text.length ? idx : -1;
    })
    .filter((idx) => idx !== -1);

  const done = configs.every((cfg, idx) => tick - idx * 6 >= cfg.text.length);

  return { lines, activeIndices, done };
}
