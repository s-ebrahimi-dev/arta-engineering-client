/**
 * Resolve public asset paths using Vite's configured base URL.
 *
 * Works with:
 * - Local development
 * - Gerdoo deployment
 * - GitHub Pages repository deployment
 */
export function getAssetUrl(path: string): string {
  const baseUrl = import.meta.env.BASE_URL;

  // Preserve external and special URLs.
  if (
    /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) ||
    /^(?:data:|blob:|#)/i.test(path)
  ) {
    return path;
  }

  // Avoid adding the base path twice.
  if (
    baseUrl !== "/" &&
    (path === baseUrl.slice(0, -1) || path.startsWith(baseUrl))
  ) {
    return path;
  }

  return `${baseUrl}${path.replace(/^\/+/, "")}`;
}
