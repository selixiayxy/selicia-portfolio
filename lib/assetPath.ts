const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/**
 * Prepends the base path to local asset URLs.
 * External URLs (http/https) are returned unchanged.
 */
export function assetPath(src: string): string {
  if (!src || src.startsWith('http')) return src
  return `${BASE}${src}`
}
