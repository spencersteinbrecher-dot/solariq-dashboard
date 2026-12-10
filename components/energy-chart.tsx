'use client'

import { useState } from 'react'
import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { chartData, type Range } from '@/lib/demo-data'
import { SectionHeading } from './section-heading'

const ranges: { id: Range; label: string; unit: string }[] = [
  { id: 'daily', label: 'Daily', unit: 'kWh per hour' },
  { id: 'weekly', label: 'Weekly', unit: 'kWh per day' },
  { id: 'monthly', label: 'Monthly', unit: 'kWh per day' },
]

export function EnergyChart() {
  const [range, setRange] = useState<Range>('daily')
  const active = ranges.find((r) => r.id === range)!
  const data = chartData[range]
  const total = data.reduce((s, d) => s + d.kwh, 0).toFixed(1)

  return (
    <section id="energy" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Performance analysis" title="Energy generation" description="Compare simulated generation against an illustrative expected-output curve. Switch the time range to explore." demo />
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total ({active.label.toLowerCase()}, simulated)</p>
            <p className="text-3xl font-bold">{total} <span className="text-base font-medium text-muted-foreground">kWh</span></p>
          </div>
          <div role="tablist" aria-label="Time range" className="flex rounded-lg border border-border bg-background p-1">
            {ranges.map((r) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={range === r.id}
                onClick={() => setRange(r.id)}
                className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${range === r.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-72 w-full sm:h-80" role="img" aria-label={`Simulated energy generation chart, ${active.label} view`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="gen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#20315a" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" stroke="#93a4c7" fontSize={12} tickLine={false} interval="preserveStartEnd" minTickGap={24} />
              <YAxis stroke="#93a4c7" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#0f1b33', border: '1px solid #20315a', borderRadius: 8, color: '#e8eefc' }} labelStyle={{ color: '#93a4c7' }} />
              <Area type="monotone" dataKey="kwh" name="Simulated generation" stroke="#10b981" strokeWidth={2} fill="url(#gen)" />
              <Line type="monotone" dataKey="expected" name="Expected (illustrative)" stroke="#93a4c7" strokeDasharray="5 5" dot={false} strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Unit: {active.unit}. All values are generated for demonstration and are not measurements.</p>
      </div>
    </section>
  )
}
