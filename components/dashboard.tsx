import { Activity, BatteryCharging, Gauge, HeartPulse, Zap } from 'lucide-react'
import { panels } from '@/lib/demo-data'
import { SectionHeading } from './section-heading'

export function Dashboard() {
  const totalW = panels.reduce((s, p) => s + p.powerW, 0)
  const avgHealth = Math.round(panels.reduce((s, p) => s + p.health, 0) / panels.length)
  const healthy = panels.filter((p) => p.status === 'healthy').length
  const cards = [
    { icon: Zap, label: 'Current power', value: (totalW / 1000).toFixed(2), unit: 'kW', sub: 'Simulated array output' },
    { icon: BatteryCharging, label: 'Daily generation', value: '21.4', unit: 'kWh', sub: 'Simulated, today so far' },
    { icon: Gauge, label: 'System efficiency', value: '86', unit: '%', sub: 'Simulated vs. expected output' },
    { icon: HeartPulse, label: 'Panel health', value: String(avgHealth), unit: '%', sub: `${healthy} of ${panels.length} panels healthy (simulated)` },
  ]
  return (
    <section id="dashboard" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Monitoring" title="System dashboard" description="A mock-up of the key indicators a SolarIQ monitoring interface would present." demo />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="group rounded-2xl border border-border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/60">
            <div className="mb-4 flex items-center justify-between text-muted-foreground">
              <span className="text-sm">{c.label}</span>
              <c.icon className="size-5 text-primary" aria-hidden="true" />
            </div>
            <p className="text-4xl font-bold tracking-tight text-primary">
              {c.value}<span className="ml-1 text-lg font-medium text-muted-foreground">{c.unit}</span>
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Activity className="size-3.5" aria-hidden="true" /> {c.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
