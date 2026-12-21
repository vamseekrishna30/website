import type { Metadata } from 'next'
import { InternalPage } from '@/components/internal-page'
import { Reveal } from '@/components/reveal'
import { suppliers } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Suppliers | Struct ACE Engineers',
  description: 'Meet the trusted material suppliers supporting Struct ACE Engineers construction projects in Chennai.',
}

export default function SuppliersPage() {
  return (
    <InternalPage
      eyebrow="Our suppliers"
      title="Materials from trusted suppliers."
      description="A network of material partners supporting quality construction across our projects."
      image="/images/villa.png"
    >
      <section aria-labelledby="supplier-list-title" className="gutter py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-3 md:mb-14">
          <p className="eyebrow">Material partners</p>
          <h2 id="supplier-list-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            Suppliers we work with
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {suppliers.map((supplier, index) => (
            <li key={supplier}>
              <Reveal delay={(index % 3) * 0.06} className="flex min-h-36 items-end rounded-xl border border-border bg-card p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 md:min-h-44 md:p-8">
                <h3 className="font-serif text-2xl leading-tight md:text-3xl">{supplier}</h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </InternalPage>
  )
}
