// Firestore serverTimestamp() resolves to a Firestore Timestamp object once
// synced from the server. Immediately after a local write (before the server
// round-trip), onSnapshot may briefly report it as `null` (pending), so we
// guard against that too.
export function formatTimestamp(timestamp) {
  if (!timestamp) return 'Just now'

  const date = typeof timestamp.toDate === 'function' ? timestamp.toDate() : timestamp
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`

  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 7) return `${diffDays}d ago`

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  })
}
