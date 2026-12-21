'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { contact, navItems } from '@/lib/content'

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[padding] duration-500',
        solid || scrolled || open ? 'pt-3' : 'pt-0',
      )}
    >
      <div
        className={cn(
          'mx-auto w-full max-w-7xl border transition-all duration-500',
          solid || scrolled || open
            ? 'glass-strong w-[calc(100%-1.5rem)] md:w-[calc(100%-2.5rem)]'
            : 'rounded-xl border-transparent bg-transparent',
        )}
      >
      <div className="flex h-16 items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Struct ACE Engineers — home">
          {/* Crops the square mark out of the full wordmark logo file. */}
          <span className="relative block size-9 shrink-0 overflow-hidden">
            <Image
              src="/images/original/logo.png"
              alt=""
              width={90}
              height={60}
              className="absolute -left-[26.8px] -top-[2.2px] h-[60px] w-[90px] max-w-none"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl">Struct ACE</span>
            <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              Engineers
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-foreground/80 transition-colors hover:text-bronze"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={contact.phoneHref}
            className="hidden text-sm font-semibold tabular-nums md:inline"
          >
            {contact.phone}
          </a>
          <Link
            href="/contact"
            className="hidden rounded-md bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-bronze sm:inline-flex"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            className="glass inline-flex size-10 items-center justify-center rounded-md lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border/60 lg:hidden"
      >
        <ul className="flex flex-col px-5 py-4 md:px-8">
          {navItems.map((item) => (
            <li key={item.href} className="border-b border-border last:border-b-0">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 font-serif text-2xl"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <a href={contact.phoneHref} className="text-sm font-semibold tabular-nums">
              {contact.phone}
            </a>
          </li>
        </ul>
      </nav>
      </div>
    </header>
  )
}
