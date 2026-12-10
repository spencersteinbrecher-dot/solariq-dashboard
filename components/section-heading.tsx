import type { ReactNode } from 'react'
import { DemoBadge } from './demo-badge'

export function SectionHeading({ eyebrow, title, description, demo }: { eyebrow: string; title: string; description: string; demo?: ReactNode | boolean }) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">{eyebrow}</p>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {demo ? <DemoBadge /> : null}
      </div>
      <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}
