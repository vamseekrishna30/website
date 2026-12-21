'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { stats } from '@/lib/content'
import { PhotoBackdrop } from './photo-backdrop'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Stats() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        root.current?.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          const target = Number(el.dataset.count)
          const counter = { v: 0 }
          gsap.to(counter, {
            v: target,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            onUpdate: () => {
              el.textContent = Math.round(counter.v).toLocaleString('en-US')
            },
            onComplete: () => {
              el.textContent = el.dataset.display ?? String(target)
            },
          })
          el.textContent = '0'
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      aria-label="Company statistics"
      className="on-photo relative isolate overflow-hidden py-20 md:py-24"
    >
      <PhotoBackdrop src="/images/structure-formwork.png" />
      <dl className="gutter grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-dark flex flex-col gap-3 p-6">
            <dt className="order-2 text-sm leading-relaxed text-primary-foreground/70">{s.label}</dt>
            <dd className="order-1 font-serif text-5xl tabular-nums md:text-6xl">
              <span data-count={s.value} data-display={s.display}>
                {s.display}
              </span>
              <span className="text-bronze">{s.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
