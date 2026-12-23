/** Company and user from the access token, so one account's drafts are never offered to another. */
export function draftScope(token: string | null): string {
  try {
    const part = token!.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const claims = JSON.parse(atob(part)) as { tenantId?: string; sub?: string }
    return claims.tenantId && claims.sub ? `${claims.tenantId}:${claims.sub}:` : ''
  } catch {
    return ''
  }
}
