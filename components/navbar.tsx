'use client'

import { useEffect, useState } from 'react'
import { Menu, Sun, X } from 'lucide-react'

const links = [
  { href: '#dashboard', label: 'Dashboard' },
  { href: '#energy', label: 'Energy' },
  { href: '#panels', label: 'Panels' },
  { href: '#alerts', label: 'Alerts' },
  { href: '#technology', label: 'Technology' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    const onScroll = () => {
      if (window.scrollY < 200) setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sun className="size-5" aria-hidden="true" />
          </span>
          Solar<span className="text-primary">IQ</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors hover:text-primary ${active === l.href ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="rounded-md p-2 text-muted-foreground hover:text-foreground md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border/60 px-4 py-2 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} aria-current={active === l.href ? 'true' : undefined} className={`block rounded-md px-3 py-3 text-sm hover:text-primary ${active === l.href ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground'}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
