import { BookOpen } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-foreground">Solar<span className="text-primary">IQ</span> — Intelligent Solar Panel Monitoring</p>
          <p className="mt-1">All dashboard, chart, panel, and alert data on this page is simulated for demonstration.</p>
        </div>
        <a href="https://github.com/spencersteinbrecher-dot/solar-iq-ai-panel-monitoring" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground transition hover:text-primary">
          <BookOpen className="size-5" aria-hidden="true" /> Project documentation on GitHub
        </a>
      </div>
    </footer>
  )
}
