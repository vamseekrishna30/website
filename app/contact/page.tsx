import type { Metadata } from 'next'
import { Contact, SiteFooter } from '@/components/contact'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Contact | Struct ACE Engineers',
  description: 'Contact Struct ACE Engineers in Chennai by phone, email or office location to discuss a residential, commercial or institutional project.',
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader solid />
      <main>
        <Contact isPage />
      </main>
      <SiteFooter />
    </>
  )
}
