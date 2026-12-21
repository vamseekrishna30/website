import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SiteFooter } from '@/components/contact'
import { SiteHeader } from '@/components/site-header'
import { PhotoBackdrop } from '@/components/photo-backdrop'
import { Reveal } from '@/components/reveal'

type InternalPageProps = {
  eyebrow: string
  title: string
  description: string
  image: string
  children: ReactNode
}

export function InternalPage({ eyebrow, title, description, image, children }: InternalPageProps) {
  return (
    <>
      <SiteHeader solid />
      <main>
        <section className="on-photo relative isolate flex min-h-[58svh] items-end overflow-hidden pb-12 pt-32 md:min-h-[66svh] md:pb-16">
          <PhotoBackdrop src={image} />
          <div className="gutter flex w-full flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal className="flex max-w-4xl flex-col gap-5">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="font-serif text-5xl leading-[1.04] text-balance md:text-7xl">{title}</h1>
              <p className="max-w-2xl text-base leading-relaxed text-primary-foreground/80 text-pretty md:text-lg">
                {description}
              </p>
            </Reveal>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 self-start rounded-md bg-primary-foreground px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:bg-bronze hover:text-primary-foreground md:self-auto"
            >
              Discuss a project
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
