import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUp, ChevronRight } from 'lucide-react'
import { InternalPage } from '@/components/internal-page'
import { PaymentDetailsTable } from '@/components/payment-details-table'
import { Reveal } from '@/components/reveal'
import {
  completionHighRiseFees,
  completionNonHighRiseFees,
  highRiseFees,
  nonHighRiseFees,
} from '@/data/payment-details'

export const metadata: Metadata = {
  title: 'Government Fees | Building Approval Charges',
  description:
    'Explore building approval charges, statutory fees and completion certificate application charges for High-Rise and Non-High-Rise Buildings.',
}

const sectionLinks = [
  { href: '#high-rise-buildings', label: 'High-Rise Buildings' },
  { href: '#non-high-rise-buildings', label: 'Non-High-Rise Buildings' },
  { href: '#completion-certificate', label: 'Completion Certificate Charges' },
]

export default function PaymentDetailsPage() {
  return (
    <InternalPage
      eyebrow="Statutory charges"
      title="Government Fees"
      description="Explore the applicable statutory charges and fee details for building approvals and completion certificate applications."
      image="/images/interior-concrete.png"
    >
      <div id="top" className="gutter py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-bronze">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="font-medium text-foreground">Government Fees</span>
        </nav>

        <Reveal className="flex flex-col gap-6 border-b border-border pb-10">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
            This page provides a structured reference to the applicable CMDA statutory charges,
            fees, and government order references based on building category and application type
            — covering High-Rise Buildings, Non-High-Rise Buildings, and Completion Certificate
            applications.
          </p>
          <nav aria-label="Jump to section" className="flex flex-wrap gap-2.5">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center rounded-md border border-border bg-card px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-bronze hover:text-bronze"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/payment-guide"
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-bronze"
            >
              IFHRMS Payment Guide
            </Link>
          </nav>
        </Reveal>

        <section
          id="high-rise-buildings"
          aria-labelledby="high-rise-heading"
          className="scroll-mt-24 py-12 md:py-16"
        >
          <Reveal className="mb-6 flex flex-col gap-2">
            <p className="eyebrow">Section A</p>
            <h2
              id="high-rise-heading"
              className="font-serif text-3xl leading-tight text-balance md:text-4xl"
            >
              Charges collected for High Rise Buildings
            </h2>
          </Reveal>
          <PaymentDetailsTable
            rows={highRiseFees}
            caption="Charges collected for High Rise Buildings"
          />
        </section>

        <section
          id="non-high-rise-buildings"
          aria-labelledby="non-high-rise-heading"
          className="scroll-mt-24 border-t border-border py-12 md:py-16"
        >
          <Reveal className="mb-6 flex flex-col gap-2">
            <p className="eyebrow">Section B</p>
            <h2
              id="non-high-rise-heading"
              className="font-serif text-3xl leading-tight text-balance md:text-4xl"
            >
              Charges collected for Non High-Rise Buildings
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Rates distinguish between Residential, Commercial, and CBA categories where
              applicable.
            </p>
          </Reveal>
          <PaymentDetailsTable
            rows={nonHighRiseFees}
            caption="Charges collected for Non High-Rise Buildings"
          />
        </section>

        <section
          id="completion-certificate"
          aria-labelledby="completion-heading"
          className="scroll-mt-24 border-t border-border py-12 md:py-16"
        >
          <Reveal className="mb-8 flex flex-col gap-2">
            <p className="eyebrow">Section C</p>
            <h2
              id="completion-heading"
              className="font-serif text-3xl leading-tight text-balance md:text-4xl"
            >
              Collection of Charges for Completion Certificate Applications
            </h2>
          </Reveal>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                High-Rise Buildings
              </h3>
              <PaymentDetailsTable
                rows={completionHighRiseFees}
                caption="Completion Certificate Charges for High-Rise Buildings"
              />
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                Non-High-Rise Buildings
              </h3>
              <PaymentDetailsTable
                rows={completionNonHighRiseFees}
                caption="Completion Certificate Charges for Non-High-Rise Buildings"
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end border-t border-border pt-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-bronze hover:text-bronze"
          >
            <ArrowUp className="size-3.5" aria-hidden />
            Back to top
          </a>
        </div>
      </div>
    </InternalPage>
  )
}
