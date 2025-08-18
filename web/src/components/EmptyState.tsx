import React from 'react'

export default function EmptyState({ title = 'Nothing to show', body }: { title?: string; body?: string }) {
  return (
    <div className="empty" role="status" aria-live="polite" style={{ padding: 8 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
      {body ? <div style={{ opacity: .8 }}>{body}</div> : null}
    </div>
  )
}
