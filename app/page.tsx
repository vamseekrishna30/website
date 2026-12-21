import { About } from '@/components/about'
import { Contact, SiteFooter } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Partners } from '@/components/partners'
import { Projects } from '@/components/projects'
import { Services } from '@/components/services'
import { SiteHeader } from '@/components/site-header'
import { Stats } from '@/components/stats'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Stats />
        <Projects />
        <Partners />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
