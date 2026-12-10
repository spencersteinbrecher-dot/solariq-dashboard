import { FlaskConical } from 'lucide-react'

export function DemoBadge({ children = 'Demonstration data' }: { children?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/10 px-2.5 py-1 text-xs font-medium text-amber">
      <FlaskConical className="size-3.5" aria-hidden="true" />
      {children}
    </span>
  )
}
