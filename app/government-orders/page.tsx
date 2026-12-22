import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { InternalPage } from '@/components/internal-page'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Government Orders | Struct ACE Engineers',
  description: 'Tamil Nadu building approval government orders.',
}

const governmentOrders = [
  {
    title: 'G.O. 219, 3 December 2026: Self-certification',
    description:
      'Self-certification now covers larger homes, and eligible small commercial buildings.',
    buttonLabel: 'Read G.O. 219',
    href: 'https://cms.tn.gov.in/cms_migrated/document/GO/hud_e_219_2026.pdf',
  },
  {
    title: 'G.O. 194, 26 October 2026: Building rule changes',
    description: 'Changes to building height, FSI, land use and parking.',
    buttonLabel: 'Read G.O. 194',
    href: 'https://cms.tn.gov.in/cms_migrated/document/GO/hud_e_194_2026.pdf',
  },
  {
    title: 'G.O. 179, 7 October 2026: Third-party certification',
    description:
      'Registered architects and Grade I engineers can certify eligible building plans.',
    buttonLabel: 'Read G.O. 179',
    href: 'https://www.stationeryprinting.tn.gov.in/gazette/2026/43_III_1A_2026.pdf',
  },
  {
    title: 'G.O. 126, 15 June 2026: High-rise buildings in Chennai',
    description:
      'Change in how high-rise applications are scrutinised in the Chennai Metropolitan Area.',
    buttonLabel: 'Read G.O. 126',
    href: 'https://cms.tn.gov.in/cms_migrated/document/GO/hud_e_126_2026.pdf',
  },
  {
    title: 'G.O. 94, 18 July 2024: Self-certification fees',
    description: 'For current fees, please check the official portal.',
    buttonLabel: 'Open the official portal',
    href: 'https://onlineppa.tn.gov.in',
  },
]

export default function GovernmentOrdersPage() {
  return (
    <InternalPage
      eyebrow="Government Orders"
      title="Tamil Nadu building approval government orders"
      description="Summary only. Please check the official G.O. before applying. Struct ACE is not a government website."
      image="/images/interior-concrete.png"
    >
      <section aria-labelledby="government-orders-heading" className="gutter py-16 md:py-24">
        <h2 id="government-orders-heading" className="sr-only">
          Tamil Nadu building approval government orders
        </h2>
        <ol className="flex flex-col gap-5">
          {governmentOrders.map((order, index) => (
            <li key={order.title}>
              <Reveal
                delay={(index % 3) * 0.05}
                className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-8"
              >
                <div className="flex flex-col gap-2">
                  <p className="eyebrow">0{index + 1}</p>
                  <h3 className="font-serif text-2xl leading-tight text-pretty md:text-3xl">
                    {order.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {order.description}
                  </p>
                </div>
                <a
                  href={order.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-md bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-bronze sm:self-center"
                >
                  {order.buttonLabel}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          Summary only. Please check the official G.O. before applying. Struct ACE is not a
          government website.
        </p>
      </section>
    </InternalPage>
  )
}
