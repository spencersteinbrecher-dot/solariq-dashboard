'use client'

import { useState } from 'react'
import { AlertOctagon, AlertTriangle, Check, Info, Wrench } from 'lucide-react'
import { alerts as initial } from '@/lib/demo-data'
import { SectionHeading } from './section-heading'

const icons = { critical: AlertOctagon, warning: AlertTriangle, info: Info }
const color = { critical: 'text-rose border-rose/40', warning: 'text-amber border-amber/40', info: 'text-primary border-primary/40' }

export function MaintenanceAlerts() {
  const [resolved, setResolved] = useState<number[]>([])
  const open = initial.filter((a) => !resolved.includes(a.id))
  return (
    <section id="alerts" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Preventive maintenance" title="Maintenance alerts" description="Example alerts with recommended actions. Mark an alert as resolved to see the list update." demo />
      <ul className="space-y-3">
        {open.map((a) => {
          const Icon = icons[a.severity]
          return (
            <li key={a.id} className={`flex flex-col gap-4 rounded-2xl border bg-card p-5 transition hover:bg-secondary/50 sm:flex-row sm:items-center ${color[a.severity]}`}>
              <Icon className="size-6 shrink-0" aria-hidden="true" />
              <div className="flex-1 text-foreground">
                <p className="font-semibold">{a.title} <span className="ml-1 text-sm font-normal text-muted-foreground">· {a.panel}</span></p>
                <p className="mt-1 flex items-start gap-2 text-sm text-muted-foreground"><Wrench className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{a.action}</p>
              </div>
              <button onClick={() => setResolved((r) => [...r, a.id])} className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary">
                <Check className="size-4" aria-hidden="true" /> Mark resolved
              </button>
            </li>
          )
        })}
        {open.length === 0 && (
          <li className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
            All demo alerts resolved.{' '}
            <button onClick={() => setResolved([])} className="text-primary underline underline-offset-4">Reset</button>
          </li>
        )}
      </ul>
    </section>
  )
}
