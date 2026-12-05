/** The site's public address; every canonical, share and sitemap URL is on it. */
export const SITE_URL = 'https://johnny.mov'

/** An absolute johnny.mov address for a site path; an absolute URL passes through. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}
