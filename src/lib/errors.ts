// Turns a failed API call into a message for the user. 403 means the action was refused,
// not that it failed, so it gets its own wording instead of a generic "Failed".
export function apiErrorMessage(err: unknown, fallback: string): string {
  const response = (err as { response?: { status?: number; data?: { message?: string; error?: unknown } } })?.response
  const status = response?.status
  // Some controllers put the sentence under `error`; a 5xx one may be internal detail.
  const fallbackText = status && status < 500 && typeof response?.data?.error === 'string' ? response.data.error : undefined
  const serverMessage = response?.data?.message ?? fallbackText
  if (status === 403) return serverMessage ?? 'You do not have permission to do that.'
  if (status === 404) return serverMessage ?? 'Not found. It may have been removed.'
  if (!status) return 'Could not reach the server. Check your connection.'
  return serverMessage ?? fallback
}
