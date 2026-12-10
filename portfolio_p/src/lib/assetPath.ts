const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/**
 * Prefixes root-relative public asset paths with the configured Next.js basePath
 * so static exports work under project subpaths like /Portfolio/.
 */
export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|data:|#)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return BASE_PATH ? `${BASE_PATH}${normalized}` : normalized;
}
