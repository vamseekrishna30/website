'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact } from '@/lib/content'

const fieldClassName =
  'w-full border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-bronze focus:ring-2 focus:ring-bronze/20'

export function InquiryForm() {
  const [draftOpened, setDraftOpened] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Project enquiry from ${String(formData.get('name') || '').trim()}`
    const body = [
      `Name: ${String(formData.get('name') || '').trim()}`,
      `Email: ${String(formData.get('email') || '').trim()}`,
      `Phone: ${String(formData.get('phone') || '').trim()}`,
      `Project type: ${String(formData.get('projectType') || '').trim()}`,
      `Project location: ${String(formData.get('location') || '').trim()}`,
      '',
      'Project details:',
      String(formData.get('details') || '').trim(),
    ].join('\n')

    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraftOpened(true)
  }

  return (
    <div className="glass-strong p-6 text-foreground md:p-8">
      <div className="mb-6 flex flex-col gap-2">
        <p className="eyebrow">Project enquiry</p>
        <h2 className="font-serif text-3xl leading-tight text-balance md:text-4xl">Tell us what you&apos;re planning.</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Share a few details and we&apos;ll get back to you about your project.
        </p>
      </div>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="inquiry-name">
            Your name <span className="sr-only">(required)</span>
            <input id="inquiry-name" className={fieldClassName} name="name" autoComplete="name" required maxLength={100} placeholder="Full name" />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="inquiry-email">
            Email address <span className="sr-only">(required)</span>
            <input id="inquiry-email" className={fieldClassName} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="inquiry-phone">
            Phone number
            <input id="inquiry-phone" className={fieldClassName} name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your contact number" />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="inquiry-type">
            Project type <span className="sr-only">(required)</span>
            <select id="inquiry-type" className={fieldClassName} name="projectType" defaultValue="" required>
              <option value="" disabled>Select a project type</option>
              <option>Residential construction</option>
              <option>Commercial construction</option>
              <option>Institutional works</option>
              <option>Civil contract works</option>
              <option>Other</option>
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="inquiry-location">
          Project location <span className="sr-only">(required)</span>
          <input id="inquiry-location" className={fieldClassName} name="location" autoComplete="address-level2" required maxLength={120} placeholder="City or project address" />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="inquiry-details">
          A little about the project <span className="sr-only">(required)</span>
          <textarea id="inquiry-details" className={`${fieldClassName} min-h-32 resize-y`} name="details" required maxLength={3000} placeholder="Scope, approximate size, timeline, or anything else we should know" />
        </label>

        <div className="flex flex-col items-start gap-3">
          <button type="submit" className="inline-flex items-center gap-3 bg-primary px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-bronze">
            Prepare enquiry email
            <ArrowUpRight className="size-4" aria-hidden />
          </button>
          <p className="text-xs leading-relaxed text-muted-foreground">
            This opens your email app with the details prefilled. Review and send the email to complete your enquiry.
          </p>
          {draftOpened && (
            <p role="status" className="text-sm leading-relaxed text-foreground">
              Your email draft should be ready. If it didn&apos;t open, email us at{' '}
              <a className="underline underline-offset-4" href={contact.emailHref}>{contact.email}</a>.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
