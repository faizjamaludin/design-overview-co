// The API returns file paths relative to its own origin (/uploads/...). They must be
// requested against VITE_BASE_URL, not the frontend's own host.
export function absoluteUrl(url?: string | null): string | undefined {
  if (!url) return undefined
  if (/^(https?:|blob:|data:)/i.test(url)) return url
  return `${import.meta.env.VITE_BASE_URL ?? ''}${url}`
}
