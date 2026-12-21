import type { Metadata } from 'next'
import { InternalPage } from '@/components/internal-page'
import { Reveal } from '@/components/reveal'
import { clients } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Clients | Struct ACE Engineers',
  description: 'Builders and promoters who have worked with Struct ACE Engineers on civil construction projects.',
}

export default function ClientsPage() {
  return (
    <InternalPage
      eyebrow="Client relationships"
      title="Built on trust, carried forward."
      description="Builders and promoters associated with Struct ACE Engineers and its civil contract work."
      image="/images/institutional.png"
    >
      <section aria-labelledby="client-list-title" className="gutter py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-3 md:mb-14">
          <p className="eyebrow">Our clients</p>
          <h2 id="client-list-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            Builders &amp; promoters
          </h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, index) => (
            <li key={client.name}>
              <Reveal delay={index * 0.08} className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
                <h3 className="font-serif text-3xl leading-tight">{client.name}</h3>
                <p className="leading-relaxed text-muted-foreground text-pretty">{client.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </InternalPage>
  )
}
