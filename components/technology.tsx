import { ChartNoAxesCombined, Cpu, ScanSearch, Wifi } from 'lucide-react'
import { SectionHeading } from './section-heading'

const items = [
  { icon: Cpu, title: 'Embedded systems', text: 'Microcontroller-based hardware that acquires and preprocesses electrical readings at the panel or string level.' },
  { icon: Wifi, title: 'IoT sensors', text: 'Connected sensors for quantities such as voltage, current, and temperature, transmitting data for remote monitoring.' },
  { icon: ScanSearch, title: 'Intelligent fault detection', text: 'Analysis that flags deviations from expected behavior so faults can be identified early.' },
  { icon: ChartNoAxesCombined, title: 'Data analytics', text: 'Performance analysis and trend tracking that supports preventive maintenance decisions.' },
]

export function Technology() {
  return (
    <section id="technology" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Technology" title="How SolarIQ works" description="The building blocks of the project. See the documentation repository for design details." />
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.title} className="rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/60">
            <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary"><i.icon className="size-6" aria-hidden="true" /></span>
            <h3 className="text-lg font-semibold">{i.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{i.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
