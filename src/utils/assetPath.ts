/**
 * Resolves public asset paths (e.g. "/images/profile.jpg" or "/resume.pdf")
 * against Vite's configured `BASE_URL` so deployments work both at root ("/")
 * and on GitHub Pages subpaths ("/StudentPortfolio/").
 */
export function resolvePublicPath(path?: string): string {
  if (!path) return '';
  const trimmed = path.trim();
  if (!trimmed) return '';

  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;

  return `${normalizedBase}${normalizedPath}`;
}
