'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { contact, navItems, paymentMenuItems, suppliersMenuItems } from '@/lib/content'

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [mobilePaymentOpen, setMobilePaymentOpen] = useState(false)
  const [suppliersOpen, setSuppliersOpen] = useState(false)
  const [mobileSuppliersOpen, setMobileSuppliersOpen] = useState(false)
  const paymentRef = useRef<HTMLLIElement>(null)
  const suppliersRef = useRef<HTMLLIElement>(null)

  const isPaymentActive = paymentMenuItems.some((item) => pathname === item.href)
  const isSuppliersActive = suppliersMenuItems.some((item) => pathname === item.href)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setPaymentOpen(false)
        setSuppliersOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!paymentOpen && !suppliersOpen) return
    const onClickOutside = (e: MouseEvent) => {
      if (paymentRef.current && !paymentRef.current.contains(e.target as Node)) {
        setPaymentOpen(false)
      }
      if (suppliersRef.current && !suppliersRef.current.contains(e.target as Node)) {
        setSuppliersOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [paymentOpen, suppliersOpen])

  useEffect(() => {
    setPaymentOpen(false)
    setSuppliersOpen(false)
    setOpen(false)
  }, [pathname])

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
              {navItems.slice(0, 3).map((item) => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'text-sm font-medium transition-colors hover:text-bronze',
                        active ? 'text-bronze' : 'text-foreground/80',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}

              <li ref={paymentRef} className="relative">
                <button
                  type="button"
                  aria-expanded={paymentOpen}
                  aria-controls="payment-dropdown"
                  onClick={() => setPaymentOpen((v) => !v)}
                  className={cn(
                    'inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm',
                    isPaymentActive || paymentOpen ? 'text-bronze' : 'text-foreground/80',
                  )}
                >
                  Approval Fees
                  <ChevronDown
                    className={cn(
                      'size-4 transition-transform duration-200',
                      paymentOpen && 'rotate-180',
                    )}
                    aria-hidden
                  />
                </button>

                <div
                  id="payment-dropdown"
                  role="menu"
                  aria-label="Payment menu"
                  hidden={!paymentOpen}
                  className="absolute left-0 top-full mt-4 w-56 overflow-hidden rounded-xl border border-border bg-card p-1.5 shadow-xl"
                >
                  {paymentMenuItems.map((item) => {
                    const active = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setPaymentOpen(false)}
                        className={cn(
                          'block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none',
                          active ? 'bg-bronze/10 text-bronze' : 'text-foreground',
                        )}
                      >
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
              </li>

              <li ref={suppliersRef} className="relative">
                <button
                  type="button"
                  aria-expanded={suppliersOpen}
                  aria-controls="suppliers-dropdown"
                  onClick={() => {
                    setSuppliersOpen((v) => !v)
                    setPaymentOpen(false)
                  }}
                  className={cn(
                    'inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm',
                    isSuppliersActive || suppliersOpen ? 'text-bronze' : 'text-foreground/80',
                  )}
                >
                  Government Orders
                  <ChevronDown
                    className={cn(
                      'size-4 transition-transform duration-200',
                      suppliersOpen && 'rotate-180',
                    )}
                    aria-hidden
                  />
                </button>

                <div
                  id="suppliers-dropdown"
                  role="menu"
                  aria-label="Government Orders menu"
                  hidden={!suppliersOpen}
                  className="absolute left-0 top-full mt-4 w-56 overflow-hidden rounded-xl border border-border bg-card p-1.5 shadow-xl"
                >
                  {suppliersMenuItems.map((item) => {
                    const active = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setSuppliersOpen(false)}
                        className={cn(
                          'block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none',
                          active ? 'bg-bronze/10 text-bronze' : 'text-foreground',
                        )}
                      >
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
              </li>

              {navItems.slice(4).map((item) => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'text-sm font-medium transition-colors hover:text-bronze',
                        active ? 'text-bronze' : 'text-foreground/80',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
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
            {navItems.slice(0, 3).map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center justify-between py-4 font-serif text-2xl',
                      active && 'text-bronze',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}

            <li className="border-b border-border">
              <button
                type="button"
                aria-expanded={mobilePaymentOpen}
                aria-controls="mobile-payment-menu"
                onClick={() => setMobilePaymentOpen((v) => !v)}
                className={cn(
                  'flex w-full items-center justify-between py-4 font-serif text-2xl',
                  isPaymentActive && 'text-bronze',
                )}
              >
                Approval Fees
                <ChevronDown
                  className={cn(
                    'size-5 transition-transform duration-200',
                    mobilePaymentOpen && 'rotate-180',
                  )}
                  aria-hidden
                />
              </button>
              <div
                id="mobile-payment-menu"
                hidden={!mobilePaymentOpen}
                className="flex flex-col gap-1 pb-4 pl-3"
              >
                {paymentMenuItems.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => {
                        setOpen(false)
                        setMobilePaymentOpen(false)
                      }}
                      className={cn(
                        'block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted',
                        active ? 'bg-bronze/10 text-bronze' : 'text-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </li>

            <li className="border-b border-border">
              <button
                type="button"
                aria-expanded={mobileSuppliersOpen}
                aria-controls="mobile-suppliers-menu"
                onClick={() => setMobileSuppliersOpen((v) => !v)}
                className={cn(
                  'flex w-full items-center justify-between py-4 font-serif text-2xl',
                  isSuppliersActive && 'text-bronze',
                )}
              >
                Government Orders
                <ChevronDown
                  className={cn(
                    'size-5 transition-transform duration-200',
                    mobileSuppliersOpen && 'rotate-180',
                  )}
                  aria-hidden
                />
              </button>
              <div
                id="mobile-suppliers-menu"
                hidden={!mobileSuppliersOpen}
                className="flex flex-col gap-1 pb-4 pl-3"
              >
                {suppliersMenuItems.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => {
                        setOpen(false)
                        setMobileSuppliersOpen(false)
                      }}
                      className={cn(
                        'block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted',
                        active ? 'bg-bronze/10 text-bronze' : 'text-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </li>

            {navItems.slice(4).map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href} className="border-b border-border last:border-b-0">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center justify-between py-4 font-serif text-2xl',
                      active && 'text-bronze',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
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
