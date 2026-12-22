'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems, paymentMenuItems, suppliersMenuItems } from '@/lib/content'

export function FooterNav() {
  const pathname = usePathname()
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [suppliersOpen, setSuppliersOpen] = useState(false)
  const paymentRef = useRef<HTMLLIElement>(null)
  const suppliersRef = useRef<HTMLLIElement>(null)

  const isPaymentActive = paymentMenuItems.some((item) => pathname === item.href)
  const isSuppliersActive = suppliersMenuItems.some((item) => pathname === item.href)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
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
  }, [pathname])

  return (
    <nav aria-label="Footer">
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-primary-foreground/80">
        {navItems.slice(0, 3).map((n) => {
          const active = pathname === n.href
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'transition-colors hover:text-primary-foreground',
                  active && 'text-bronze',
                )}
              >
                {n.label}
              </Link>
            </li>
          )
        })}

        <li ref={paymentRef} className="relative">
          <button
            type="button"
            aria-expanded={paymentOpen}
            aria-controls="footer-payment-dropdown"
            onClick={() => {
              setPaymentOpen((v) => !v)
              setSuppliersOpen(false)
            }}
            className={cn(
              'inline-flex items-center gap-1 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-sm',
              (isPaymentActive || paymentOpen) && 'text-bronze',
            )}
          >
            Approval Fees
            <ChevronUp
              className={cn(
                'size-3.5 transition-transform duration-200',
                paymentOpen && 'rotate-180',
              )}
              aria-hidden
            />
          </button>

          <div
            id="footer-payment-dropdown"
            role="menu"
            aria-label="Approval Fees menu"
            hidden={!paymentOpen}
            className="absolute bottom-full left-0 z-20 mb-3 w-52 overflow-hidden rounded-xl border border-border bg-card p-1.5 text-foreground shadow-xl"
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
            aria-controls="footer-suppliers-dropdown"
            onClick={() => {
              setSuppliersOpen((v) => !v)
              setPaymentOpen(false)
            }}
            className={cn(
              'inline-flex items-center gap-1 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-sm',
              (isSuppliersActive || suppliersOpen) && 'text-bronze',
            )}
          >
            Government Orders
            <ChevronUp
              className={cn(
                'size-3.5 transition-transform duration-200',
                suppliersOpen && 'rotate-180',
              )}
              aria-hidden
            />
          </button>

          <div
            id="footer-suppliers-dropdown"
            role="menu"
            aria-label="Government Orders menu"
            hidden={!suppliersOpen}
            className="absolute bottom-full left-0 z-20 mb-3 w-52 overflow-hidden rounded-xl border border-border bg-card p-1.5 text-foreground shadow-xl"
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

        {navItems.slice(4).map((n) => {
          const active = pathname === n.href
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'transition-colors hover:text-primary-foreground',
                  active && 'text-bronze',
                )}
              >
                {n.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
