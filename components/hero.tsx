'use client'

import Image from 'next/image'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowDownRight, MapPin } from 'lucide-react'
import { contact, pillars } from '@/lib/content'

gsap.registerPlugin(useGSAP)

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('[data-hero-image] img', { scale: 1.12, duration: 2.2, ease: 'power2.out' }, 0)
          .from('[data-hero-panel]', { opacity: 0, y: 40, duration: 1.1, stagger: 0.15 }, 0.3)
          .from('[data-hero-line]', { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.5)
          .from('[data-hero-fade]', { opacity: 0, y: 16, duration: 0.8, stagger: 0.08 }, '-=0.6')
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="home" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <div data-hero-image className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-facade.png"
          alt="Contemporary stilt-plus-four residential apartment building in warm evening light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/25 to-foreground/10"
          aria-hidden
        />
      </div>

      <div className="gutter flex flex-1 flex-col justify-end gap-6 pb-8 pt-32 md:pb-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-hero-panel className="glass-dark flex max-w-3xl flex-col gap-6 p-6 md:p-10">
            <p data-hero-fade className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]">
              <span className="inline-block h-px w-8 bg-primary-foreground/70" aria-hidden />
              Civil Contract Works
            </p>
            <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  Residential &amp; Commercial
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-hero-line className="block italic opacity-90">
                  Construction.
                </span>
              </span>
            </h1>
            <p data-hero-fade className="max-w-xl text-lg leading-relaxed text-primary-foreground/85 text-pretty">
              Struct ACE Engineers — your trusted construction partner for quality and timely completion, from villas
              and apartments to colleges and hospitals.
            </p>
            <div data-hero-fade className="flex flex-wrap items-center gap-4">
              <a
                href="/projects"
                className="inline-flex items-center gap-3 rounded-md bg-primary-foreground px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary transition-colors hover:bg-bronze hover:text-primary-foreground"
              >
                View Projects
                <ArrowDownRight className="size-4" aria-hidden />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center rounded-md border border-primary-foreground/40 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-primary-foreground/15"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div data-hero-panel className="glass-dark flex items-center gap-3 self-start px-5 py-4 lg:self-auto">
            <MapPin className="size-4 shrink-0" aria-hidden />
            <span className="text-sm font-medium">{contact.shortLocation}</span>
          </div>
        </div>

        <dl data-hero-panel className="glass-dark grid gap-6 p-6 sm:grid-cols-3 md:px-10">
          {pillars.map((p) => (
            <div key={p.title} data-hero-fade className="flex flex-col gap-2">
              <dt className="text-sm font-semibold">{p.title}</dt>
              <dd className="text-sm leading-relaxed text-primary-foreground/75">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
