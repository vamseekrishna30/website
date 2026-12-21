import Image from 'next/image'
import { company } from '@/lib/content'
import { PhotoBackdrop } from './photo-backdrop'
import { Reveal } from './reveal'

export function About() {
  return (
    <section id="about" className="on-photo relative isolate scroll-mt-20 overflow-hidden py-24 md:py-32">
      <PhotoBackdrop src="/images/interior-concrete.png" />
      <div className="gutter grid gap-8 lg:grid-cols-12">
        <Reveal className="glass-dark p-3 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
            <Image
              src="/images/structure-formwork.png"
              alt="Reinforced concrete frame with formwork under construction"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <Reveal className="glass-dark flex flex-col gap-6 p-6 md:p-10">
            <p className="eyebrow">About the firm</p>
            <h2 className="font-serif text-4xl leading-tight text-balance md:text-5xl">{company.name}</h2>
            <p className="text-lg leading-relaxed text-pretty">{company.description}</p>
            <p className="leading-relaxed text-primary-foreground/75 text-pretty">{company.leadership}</p>
            <p className="leading-relaxed text-primary-foreground/75 text-pretty">{company.emphasis}</p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal delay={0.1} className="glass-dark p-6">
              <figure className="flex flex-col gap-2">
                <p className="font-serif text-2xl leading-snug">{company.proprietor}</p>
                <figcaption className="text-sm leading-relaxed text-primary-foreground/70">
                  Proprietor · Civil Engineer, Post Graduate in Structural Engineering
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.15} className="glass-dark p-6">
              <h3 className="eyebrow mb-2">Our priorities</h3>
              <ul>
                {company.priorities.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-4 border-b border-primary-foreground/15 py-3 last:border-b-0"
                  >
                    <span className="size-1.5 shrink-0 bg-bronze" aria-hidden />
                    <span className="font-medium">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
