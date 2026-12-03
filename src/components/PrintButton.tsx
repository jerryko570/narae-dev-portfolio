'use client'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-bg transition-opacity hover:opacity-90"
    >
      PDF로 저장 ↓
    </button>
  )
}
