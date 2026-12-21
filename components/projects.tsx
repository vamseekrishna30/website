import Image from 'next/image'
import { projects } from '@/data/projects'
import { PhotoBackdrop } from './photo-backdrop'
import { Reveal } from './reveal'

export function Projects() {
  return (
    <section id="projects" className="on-photo relative isolate scroll-mt-20 overflow-hidden py-24 md:py-32">
      <PhotoBackdrop src="/images/hero-facade.png" position="center 30%" />
      <div className="gutter flex flex-col gap-16">
        <Reveal className="grid gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-4">Projects</p>
          <h2 className="font-serif text-4xl leading-tight text-balance md:text-6xl lg:col-span-9">
            Selected works &amp; <span className="italic opacity-90">ongoing</span> projects
          </h2>
        </Reveal>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.name}>
              <Reveal className="glass-dark h-full overflow-hidden transition-colors hover:bg-foreground/40">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3 p-5 md:p-6">
                  <p className="eyebrow text-primary-foreground/70">
                    {project.category} <span aria-hidden="true">·</span> {project.period}
                  </p>
                  <h3 className="font-serif text-2xl leading-tight text-pretty md:text-3xl">
                    {project.name}
                  </h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
