import Image from 'next/image'
import { ArrowRight, BookOpen } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Image src="/images/solar-hero.png" alt="Rows of solar panels at dusk" fill priority className="-z-20 object-cover opacity-75 brightness-110 saturate-110" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/85 via-background/50 to-background/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-background/30 to-background" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6 sm:pt-32">
        <p className="fade-up mb-4 text-sm font-medium uppercase tracking-widest text-primary">SolarIQ — Intelligent Solar Panel Monitoring</p>
        <h1 className="fade-up max-w-3xl text-balance text-5xl font-bold tracking-tight sm:text-7xl" style={{ animationDelay: '0.1s' }}>
          Intelligent Solar Monitoring. <span className="text-primary">Smarter Energy Management.</span>
        </h1>
        <p className="fade-up mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: '0.2s' }}>
          An engineering project combining embedded systems, IoT sensors, and data analytics to monitor solar performance, detect faults early, and enable preventive maintenance.
        </p>
        <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: '0.3s' }}>
          <a href="#dashboard" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
            Explore the dashboard <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href="https://github.com/spencersteinbrecher-dot/solar-iq-ai-panel-monitoring" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary">
            <BookOpen className="size-4" aria-hidden="true" /> Project documentation
          </a>
        </div>
        <p className="fade-up mt-10 max-w-xl border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground" style={{ animationDelay: '0.4s' }}>
          Why it matters: early fault detection can reduce energy losses, minimize maintenance costs, and improve solar system reliability.
        </p>
      </div>
    </section>
  )
}
