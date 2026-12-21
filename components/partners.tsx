import Image from 'next/image'
import { clients, suppliers } from '@/lib/content'
import { PhotoBackdrop } from './photo-backdrop'
import { Reveal } from './reveal'

export function Partners() {
  return (
    <>
      <div className="relative h-[50vh] min-h-80 overflow-hidden bg-muted md:h-[70vh]">
        <Image
          src="/images/institutional.png"
          alt="Contemporary institutional building with a rhythmic concrete facade"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="gutter absolute inset-x-0 bottom-6 md:bottom-10">
          <p className="glass-dark on-photo inline-flex max-w-md flex-col gap-1 px-5 py-4">
            <span className="eyebrow">Institutional works</span>
            <span className="font-serif text-xl leading-snug md:text-2xl">Colleges, hospitals and campus blocks</span>
          </p>
        </div>
      </div>

      <div className="on-photo relative isolate overflow-hidden">
        <PhotoBackdrop src="/images/villa.png" />
      <section id="suppliers" className="scroll-mt-20 py-24 md:py-32">
        <div className="gutter grid gap-12 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-4">
            <p className="eyebrow">Suppliers</p>
            <h2 className="font-serif text-4xl leading-tight text-balance md:text-5xl">
              Materials from trusted suppliers.
            </h2>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {suppliers.map((s, i) => (
              <li key={s}>
                <Reveal delay={i * 0.05} className="glass-dark flex h-full min-h-32 items-end p-6 transition-colors hover:bg-foreground/40">
                  <span className="font-serif text-2xl leading-tight">{s}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="clients" className="scroll-mt-20 py-24 md:py-32">
        <div className="gutter flex flex-col gap-14">
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <p className="eyebrow lg:col-span-3 lg:pt-4">Clients</p>
            <h2 className="font-serif text-4xl leading-tight text-balance md:text-6xl lg:col-span-9">
              Builders &amp; promoters we worked with
            </h2>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-3">
            {clients.map((c, i) => (
              <li key={c.name}>
                <Reveal delay={i * 0.1} className="glass-dark flex h-full flex-col gap-4 border-t-2 border-t-bronze p-6">
                  <h3 className="font-serif text-3xl">{c.name}</h3>
                  <p className="leading-relaxed text-primary-foreground/70 text-pretty">{c.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>
    </>
  )
}
