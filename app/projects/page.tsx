import Image from 'next/image'
import type { Metadata } from 'next'
import { InternalPage } from '@/components/internal-page'
import { Reveal } from '@/components/reveal'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects | Struct ACE Engineers',
  description: 'Browse selected residential, commercial and institutional construction projects completed and underway with Struct ACE Engineers.',
}

export default function ProjectsPage() {
  return (
    <InternalPage
      eyebrow="Selected work"
      title="Projects shaped by care and craft."
      description="A selection of residential, commercial and institutional work from Struct ACE Engineers."
      image="/images/hero-facade.png"
    >
      <section aria-labelledby="project-list-title" className="gutter py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-3 md:mb-14">
          <p className="eyebrow">Our work</p>
          <h2 id="project-list-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            Selected works &amp; ongoing projects
          </h2>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.name}>
              <Reveal delay={(index % 3) * 0.06} className="group h-full overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image src={project.image} alt={project.name} fill loading="lazy" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-3 p-5 md:p-6">
                  <p className="eyebrow">{project.category} <span aria-hidden="true">·</span> {project.period}</p>
                  <h3 className="font-serif text-2xl leading-tight text-pretty">{project.name}</h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </InternalPage>
  )
}
