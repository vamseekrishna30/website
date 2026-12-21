import Image from 'next/image'
import { services } from '@/lib/content'
import { PhotoBackdrop } from './photo-backdrop'
import { Reveal } from './reveal'

export function Services() {
  return (
    <section id="services" className="on-photo relative isolate scroll-mt-20 overflow-hidden py-24 md:py-32">
      <PhotoBackdrop src="/images/site-dusk.png" />
      <div className="gutter flex flex-col gap-16">
        <Reveal className="grid gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-4">What we do</p>
          <h2 className="font-serif text-4xl leading-tight text-balance md:text-6xl lg:col-span-9">
            Structures for homes, institutions and the businesses that build them.
          </h2>
        </Reveal>

        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} className={i === 1 ? 'md:mt-20' : undefined}>
              <Reveal delay={i * 0.1} className="group glass-dark flex flex-col gap-6 p-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-3 px-3 pb-4">
                  <h3 className="font-serif text-2xl md:text-3xl">{s.title}</h3>
                  <p className="leading-relaxed text-primary-foreground/75 text-pretty">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
