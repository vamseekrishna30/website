import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { InternalPage } from '@/components/internal-page'
import { Reveal } from '@/components/reveal'
import { services } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services | Struct ACE Engineers',
  description: 'Explore civil contract, residential, commercial and institutional construction services from Struct ACE Engineers in Chennai.',
}

export default function ServicesPage() {
  return (
    <InternalPage
      eyebrow="Services"
      title="Construction expertise, built around your project."
      description="Civil contracting and construction services for residential, commercial and institutional developments."
      image="/images/site-dusk.png"
    >
      <section aria-labelledby="services-list-title" className="gutter py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-3 md:mb-14">
          <p className="eyebrow">What we do</p>
          <h2 id="services-list-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            From groundwork to completion.
          </h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.title}>
              <Reveal delay={index * 0.08} className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col items-start gap-4 p-6 md:p-7">
                  <h3 className="font-serif text-2xl leading-tight md:text-3xl">{service.title}</h3>
                  <p className="flex-1 leading-relaxed text-muted-foreground text-pretty">{service.body}</p>
                  <Link href="/contact" aria-label={`Discuss ${service.title}`} className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary transition-colors hover:text-bronze">
                    Discuss this service
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </InternalPage>
  )
}
