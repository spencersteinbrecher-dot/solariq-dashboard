'use client'

import { useState } from 'react'
import { panels, type PanelStatus } from '@/lib/demo-data'
import { SectionHeading } from './section-heading'

const styles: Record<PanelStatus, string> = {
  healthy: 'border-primary/40 bg-primary/10 hover:border-primary',
  warning: 'border-amber/50 bg-amber/10 hover:border-amber',
  fault: 'border-rose/50 bg-rose/10 hover:border-rose',
}
const dot: Record<PanelStatus, string> = { healthy: 'bg-primary', warning: 'bg-amber', fault: 'bg-rose' }

export function PanelGrid() {
  const [selected, setSelected] = useState(panels[5].id)
  const p = panels.find((x) => x.id === selected)!
  return (
    <section id="panels" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Panel health" title="Array overview" description="Twelve panels, each with an individual health state. Select a panel to inspect its simulated readings." demo />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {panels.map((panel) => (
            <button
              key={panel.id}
              onClick={() => setSelected(panel.id)}
              aria-pressed={selected === panel.id}
              aria-label={`Panel ${panel.label}, ${panel.status}, ${panel.health}% health`}
              className={`relative aspect-[3/4] rounded-xl border p-2 text-left transition duration-300 hover:-translate-y-1 ${styles[panel.status]} ${selected === panel.id ? 'ring-2 ring-foreground/70' : ''}`}
            >
              <div className="grid h-full grid-cols-3 grid-rows-4 gap-px opacity-40" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => <span key={i} className="rounded-[2px] bg-foreground/20" />)}
              </div>
              <span className="absolute left-3 top-3 text-xs font-semibold">{panel.label}</span>
              <span className={`absolute right-3 top-3 size-2.5 rounded-full ${dot[panel.status]}`} />
              <span className="absolute bottom-3 left-3 text-sm font-bold">{panel.health}%</span>
            </button>
          ))}
        </div>
        <aside className="rounded-2xl border border-border bg-card p-6" aria-live="polite">
          <p className="text-sm text-muted-foreground">Selected panel</p>
          <h3 className="mt-1 text-2xl font-bold">{p.label}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm capitalize"><span className={`size-2.5 rounded-full ${dot[p.status]}`} />{p.status}</p>
          <dl className="mt-6 space-y-3 text-sm">
            {[['Health', `${p.health}%`], ['Output', `${p.powerW} W`], ['Temperature', `${p.tempC} °C`], ['Note', p.note]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border/60 pb-2">
                <dt className="text-muted-foreground">{k}</dt><dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex gap-4 text-xs text-muted-foreground">
            {(['healthy', 'warning', 'fault'] as const).map((s) => (
              <span key={s} className="flex items-center gap-1.5 capitalize"><span className={`size-2 rounded-full ${dot[s]}`} />{s}</span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
