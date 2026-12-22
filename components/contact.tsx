import Link from 'next/link'
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { company, contact } from '@/lib/content'
import { FooterNav } from './footer-nav'
import { PhotoBackdrop } from './photo-backdrop'
import { Reveal } from './reveal'
import { InquiryForm } from './inquiry-form'

export function Contact({ isPage = false }: { isPage?: boolean }) {
  const ContactHeading = isPage ? 'h1' : 'h2'
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.addressLines.join(', '))}`

  return (
    <section id="contact" className="on-photo relative isolate scroll-mt-20 overflow-hidden py-24 md:py-32">
      <PhotoBackdrop src="/images/institutional.png" />
      <div className="gutter grid gap-14 lg:grid-cols-12">
        <Reveal className={`glass-dark flex flex-col gap-6 p-6 md:p-10 ${isPage ? 'lg:col-span-5' : 'lg:col-span-6'}`}>
          <p className="eyebrow">Office contact</p>
          <ContactHeading className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
            Let&apos;s discuss your <span className="italic opacity-90">next build.</span>
          </ContactHeading>
          <p className="max-w-md leading-relaxed text-primary-foreground/70 text-pretty">
            For new project enquiries, call or email our team to discuss your residential, commercial or institutional project.
          </p>
        </Reveal>

        <Reveal delay={0.1} className={isPage ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-5 lg:col-start-8'}>
          <ul className="glass-dark px-6">
            <li className="border-b border-primary-foreground/15">
              <a href={contact.phoneHref} className="group flex items-start gap-5 py-6">
                <Phone className="mt-1 size-5 shrink-0 text-bronze" aria-hidden />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="eyebrow">Call us</span>
                  <span className="font-serif text-2xl tabular-nums">{contact.phone}</span>
                </span>
                <ArrowUpRight className="mt-1 size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </a>
            </li>
            <li className="border-b border-primary-foreground/15">
              <a href={contact.emailHref} className="group flex items-start gap-5 py-6">
                <Mail className="mt-1 size-5 shrink-0 text-bronze" aria-hidden />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="eyebrow">Email us</span>
                  <span className="font-serif text-xl [overflow-wrap:anywhere] md:text-2xl">{contact.email}</span>
                </span>
                <ArrowUpRight className="mt-1 size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </a>
            </li>
            <li className="border-b border-primary-foreground/15">
              <a href={contact.website} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 py-6">
                <Globe className="mt-1 size-5 shrink-0 text-bronze" aria-hidden />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="eyebrow">Website</span>
                  <span className="font-serif text-2xl">structace.in</span>
                </span>
                <ArrowUpRight className="mt-1 size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </a>
            </li>
            <li>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 py-6">
                <MapPin className="mt-1 size-5 shrink-0 text-bronze" aria-hidden />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="eyebrow">Location</span>
                  <address className="text-lg not-italic leading-relaxed">
                    {contact.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </span>
                <ArrowUpRight className="mt-1 size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </li>
          </ul>
        </Reveal>
        {isPage && (
          <Reveal delay={0.15} className="lg:col-span-8 lg:col-start-3">
            <InquiryForm />
          </Reveal>
        )}
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="gutter flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-3xl">{company.name}</p>
          <p className="text-sm italic text-primary-foreground/60">{company.tagline}</p>
        </div>
        <FooterNav />
      </div>
      <div className="gutter border-t border-primary-foreground/15 py-6 text-xs text-primary-foreground/60">
        © 2026 {company.name}. All Rights Reserved.
      </div>
    </footer>
  )
}
