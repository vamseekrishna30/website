import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUp, ArrowUpRight, ChevronRight } from 'lucide-react'
import { InternalPage } from '@/components/internal-page'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'IFHRMS (Kalanjiyam) Payment Guide | Struct ACE Engineers',
  description:
    'Complete step-by-step IFHRMS (Kalanjiyam) payment guide with screenshots for Building Plan and Layout Approval applications on the Tamil Nadu Single Window Portal.',
}

const tocItems = [
  { href: '#before-you-start', num: '01', label: 'Before You Start: Login or Register' },
  { href: '#bp-osr', num: '02', label: 'Building Plan: OSR Payment Steps' },
  { href: '#bp-demand', num: '03', label: 'Building Plan: Demand Payment Steps' },
  { href: '#layout-osr', num: '04', label: 'Layout: OSR Payment Steps' },
  { href: '#layout-demand', num: '05', label: 'Layout: Demand Payment Steps' },
  { href: '#bank-options', num: '06', label: 'Bank Options Shown in IFHRMS' },
  { href: '#receipts', num: '07', label: 'Downloading Receipts & After Payment' },
  { href: '#faq', num: '08', label: 'Frequently Asked Questions' },
]

const bankOptions = [
  'Any bank – NEFT/RTGS (RBI)',
  'State Bank of India',
  'Bank of Baroda',
  'Indian Overseas Bank',
  'Indian Bank',
  'Canara Bank',
]

function Step({
  num,
  children,
  images,
  caption,
}: {
  num: number
  children: React.ReactNode
  images?: { src: string; alt: string }[]
  caption?: string
}) {
  return (
    <li className="rounded-lg border border-border bg-background p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {num}
        </span>
        <div className="text-sm leading-relaxed text-foreground md:text-base">{children}</div>
      </div>
      {images && images.length > 0 && (
        <figure className="mt-3 overflow-hidden rounded-lg border border-border bg-card sm:ml-9">
          {images.map((img) => (
            <a
              key={img.src}
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-border last:border-b-0"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="block h-auto w-full cursor-zoom-in"
              />
            </a>
          ))}
          {caption && (
            <figcaption className="border-t border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
              {caption} (tap image to enlarge)
            </figcaption>
          )}
        </figure>
      )}
    </li>
  )
}

export default function PaymentGuidePage() {
  return (
    <InternalPage
      eyebrow="Payment Guide & Manual"
      title="IFHRMS (Kalanjiyam) Payment Guide: Building Plan and Layout Approval"
      description="Step-by-step instructions and screenshots for paying OSR and demand fees on the Tamil Nadu Single Window Portal."
      image="/images/interior-concrete.png"
    >
      <div id="top" className="gutter py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-bronze">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <Link href="/payment-details" className="transition-colors hover:text-bronze">
            Payment Details
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="font-medium text-foreground">Payment Guide</span>
        </nav>

        <Reveal className="flex flex-col gap-6 pb-10">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            This guide walks applicants in Tamil Nadu through paying Open Space Reservation (OSR)
            and demand fees for Building Plan and Layout Approval applications on the Single Window
            Portal using the IFHRMS (Kalanjiyam) payment gateway.
          </p>
          <div>
            <a
              href="https://onlineppa.tn.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-bronze"
            >
              Open Single Window Portal
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </Reveal>

        <aside className="mb-8 rounded-xl border border-bronze/40 border-l-4 border-l-bronze bg-bronze/10 p-5 md:p-6">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
            Important Notes
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">
            <li>Fees once paid are not refunded.</li>
            <li>If a payment succeeded, do not pay again. Contact the SWP helpdesk first for any payment queries.</li>
            <li>Screens on the official portal may differ from this guide.</li>
            <li>Struct ACE is not the official government portal.</li>
          </ul>
        </aside>

        <nav
          aria-labelledby="toc-title"
          className="mb-10 rounded-xl border border-border bg-card p-5 shadow-sm md:p-6"
        >
          <h2 id="toc-title" className="mb-4 font-serif text-2xl">
            Table of Contents
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {tocItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-baseline gap-2 text-sm text-foreground transition-colors hover:text-bronze"
                >
                  <span className="text-xs font-semibold text-bronze">{item.num}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <details
            id="before-you-start"
            open
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 1
              </span>
              Before You Start: Login or New Applicant Registration
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s1-portal-search.png', alt: 'Opening the Tamil Nadu Single Window Portal' }]}
                  caption="Opening the Tamil Nadu Single Window Portal."
                >
                  Go to{' '}
                  <a
                    href="https://onlineppa.tn.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-bronze underline underline-offset-2"
                  >
                    https://onlineppa.tn.gov.in
                  </a>
                  .
                </Step>
                <Step
                  num={2}
                  images={[{ src: '/images/manual/s1-portal-home.png', alt: 'Home page Login option' }]}
                  caption="Home page Login option."
                >
                  On the portal home page, select <strong>Login</strong> to open the sign-in screen.
                </Step>
                <Step
                  num={3}
                  images={[{ src: '/images/manual/s1-login-blank.png', alt: 'Login form and New Applicant Registration link' }]}
                  caption="Login form and New Applicant Registration link."
                >
                  Enter your username, password, and captcha code. If you are a new citizen
                  applicant, click <strong>New Applicant Registration</strong> to create an account
                  first.
                </Step>
                <Step
                  num={4}
                  images={[{ src: '/images/manual/s1-login-filled.png', alt: 'Click Login to enter the dashboard' }]}
                  caption="Click Login to enter the dashboard."
                >
                  Click <strong>Login</strong> to enter your dashboard.
                </Step>
              </ol>
            </div>
          </details>

          <details
            id="bp-osr"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 2
              </span>
              Building Plan: OSR Payment Steps
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s2-bp-menu.png', alt: 'Navigate to Building Plan Approval' }]}
                  caption="Navigate to Building Plan Approval."
                >
                  From the left menu, go to <strong>Building Plan &rarr; Building Plan Approval</strong>.
                </Step>
                <Step
                  num={2}
                  images={[{ src: '/images/manual/s2-bp-list.png', alt: 'Select the forward icon for the application' }]}
                  caption="Select the forward icon for the application."
                >
                  Find your application on the list page and click the <strong>forward</strong> icon in the Action column.
                </Step>
                <Step
                  num={3}
                  images={[{ src: '/images/manual/s2-bp-osr-pay.png', alt: 'Click Make IFHRMS Payment' }]}
                  caption="Click Make IFHRMS Payment."
                >
                  Review the raised OSR fee details and click <strong>Make IFHRMS Payment</strong>.
                </Step>
                <Step num={4}>
                  When the confirmation pop-up asks to redirect to the payment gateway, click <strong>OK</strong>.
                </Step>
                <Step
                  num={5}
                  images={[{ src: '/images/manual/s2-bp-ifhrms-tx.png', alt: 'Verify details and click Submit' }]}
                  caption="Verify details and click Submit."
                >
                  On the IFHRMS Payment Gateway Transaction page, verify your details and click <strong>Submit</strong>.
                </Step>
                <Step
                  num={6}
                  images={[{ src: '/images/manual/s2-bp-ifhrms-banks.png', alt: 'Select bank and click Confirm' }]}
                  caption="Select a bank and click Confirm."
                >
                  On the IFHRMS (Kalanjiyam) challan screen, payment is online only. Choose a bank from the dropdown and click <strong>Confirm</strong>.
                </Step>
                <Step
                  num={7}
                  images={[
                    { src: '/images/manual/s2-bank-login.png', alt: 'Sign in to the selected bank gateway' },
                    { src: '/images/manual/s2-bank-debit.png', alt: 'Debit account confirmation screen' },
                  ]}
                  caption="Sign in to the bank gateway and review account details."
                >
                  Sign in to your selected bank&rsquo;s gateway using your banking credentials and review the debit account details.
                </Step>
                <Step
                  num={8}
                  images={[
                    { src: '/images/manual/s2-bank-otp.png', alt: 'Enter OTP security password and confirm' },
                    { src: '/images/manual/s2-osr-success.png', alt: 'OSR payment success confirmation' },
                  ]}
                  caption="Confirm with security password to complete OSR payment."
                >
                  Enter the high security password (OTP) and click <strong>Confirm</strong>. The portal updates the status once completed.
                </Step>
                <Step
                  num={9}
                  images={[
                    { src: '/images/manual/s2-download-icon.png', alt: 'Download icon in the application list' },
                    { src: '/images/manual/s2-download-list.png', alt: 'Download list showing OSRA Fees Receipt' },
                  ]}
                  caption="Download the OSRA Fees Receipt."
                >
                  Download the OSR receipt from the <strong>Download</strong> option on the application list page. The file is then forwarded to the concerned district officer for demand generation.
                </Step>
              </ol>
            </div>
          </details>

          <details
            id="bp-demand"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 3
              </span>
              Building Plan: Demand Payment Steps
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s2-bp-list.png', alt: 'Open demand payment from the approval list' }]}
                  caption="Open demand payment from the approval list."
                >
                  Go to <strong>Building Plan &rarr; Building Plan Approval</strong> and click the <strong>forward</strong> icon next to your application.
                </Step>
                <Step
                  num={2}
                  images={[{ src: '/images/manual/s3-bp-demand.png', alt: 'Overview of the three demand payment sections' }]}
                  caption="Overview of the three demand payment sections."
                >
                  Review the three fee sections displayed: <strong>Department Head</strong>, <strong>Government Head</strong>, and <strong>Government Head Shelter</strong>.
                </Step>
              </ol>

              <h3 className="mb-3 mt-6 font-serif text-xl">Department Head Fee (&ldquo;Make SBI Payment&rdquo;)</h3>
              <ol className="flex flex-col gap-3">
                <Step num={1}>
                  Click <strong>Make SBI Payment</strong> under Department Head Payment Details and confirm redirect to the SBI Payment Gateway. Fees paid under the Department Head are remitted to the respective DTCP office.
                </Step>
              </ol>

              <h3 className="mb-3 mt-6 font-serif text-xl">Government Head Fee (&ldquo;Make IFHRMS Payment&rdquo;)</h3>
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s2-bp-ifhrms-tx.png', alt: 'Verify details and submit' }]}
                  caption="Verify details and submit."
                >
                  Click <strong>Make IFHRMS Payment</strong>. If you have PAN or Aadhaar numbers, you can enter them on the transaction page, verify all details, and click <strong>Submit</strong>.
                </Step>
                <Step
                  num={2}
                  images={[{ src: '/images/manual/s2-bp-ifhrms-banks.png', alt: 'Select a bank and confirm on the Kalanjiyam screen' }]}
                  caption="Select a bank and confirm on the Kalanjiyam screen."
                >
                  On the IFHRMS (Kalanjiyam) challan screen (online only), select a bank option and click <strong>Confirm</strong>. Complete the payment on the selected gateway (for example, card details &rarr; <strong>Continue</strong> &rarr; <strong>Pay now</strong>).
                </Step>
              </ol>

              <h3 className="mb-3 mt-6 font-serif text-xl">Government Head Shelter Fee (IFHRMS)</h3>
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s3-bp-demand-success.png', alt: 'Demand payment success confirmation' }]}
                  caption="Demand payment success confirmation."
                >
                  Once Government Head fee payment completes, follow the same IFHRMS process for <strong>Government Head Shelter Details</strong>.
                </Step>
              </ol>
            </div>
          </details>

          <details
            id="layout-osr"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 4
              </span>
              Layout: OSR Payment Steps
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s4-layout-menu.png', alt: 'Navigate to Layout Approval' }]}
                  caption="Navigate to Layout Approval."
                >
                  From the left menu, go to <strong>Layout &rarr; Layout Approval</strong>.
                </Step>
                <Step
                  num={2}
                  images={[{ src: '/images/manual/s4-layout-list.png', alt: 'Open the application from the list' }]}
                  caption="Open the application from the list."
                >
                  Find your application and click the <strong>forward</strong> icon in the Action column.
                </Step>
                <Step
                  num={3}
                  images={[{ src: '/images/manual/s4-layout-osr.png', alt: 'Choose Pay Now and click Make IFHRMS Payment' }]}
                  caption="Choose Pay Now and click Make IFHRMS Payment."
                >
                  If submitting gift deed details, enter them and click <strong>Save &amp; Continue</strong>. To pay online, click <strong>Pay Now</strong> so <strong>Make IFHRMS Payment</strong> is enabled, then click it and confirm <strong>OK</strong> on the redirect pop-up.
                </Step>
                <Step num={4}>
                  Verify details on the IFHRMS transaction page, click <strong>Submit</strong>, select a bank (online only), click <strong>Confirm</strong>, and complete the bank login and OTP confirmation.
                </Step>
                <Step num={5}>
                  Download the OSR receipt from the <strong>Download</strong> option. Once completed, the file is forwarded to the concerned district officer for demand generation.
                </Step>
              </ol>
            </div>
          </details>

          <details
            id="layout-demand"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 5
              </span>
              Layout: Demand Payment Steps
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <ol className="flex flex-col gap-3">
                <Step
                  num={1}
                  images={[{ src: '/images/manual/s5-layout-demand.png', alt: 'Department Head and Government Head sections' }]}
                  caption="Department Head and Government Head sections."
                >
                  Go to <strong>Layout &rarr; Layout Approval</strong>, click the <strong>forward</strong> icon, and review <strong>Department Head</strong> and <strong>Government Head</strong> fee sections.
                </Step>
                <Step num={2}>
                  <strong>Department Head:</strong> Click <strong>Make SBI Payment</strong> and complete payment via the SBI Payment Gateway. The fee is remitted to the respective DTCP office.
                </Step>
                <Step
                  num={3}
                  images={[{ src: '/images/manual/s5-layout-ifhrms-tx.png', alt: 'Verify details and click Submit' }]}
                  caption="Verify details and click Submit."
                >
                  <strong>Government Head:</strong> Click <strong>Make IFHRMS Payment</strong>, enter PAN/Aadhaar if available, verify details, and click <strong>Submit</strong>.
                </Step>
                <Step num={4}>
                  Select a bank option on the IFHRMS (Kalanjiyam) screen (online only), click <strong>Confirm</strong>, and complete payment on the selected gateway. Once completed, download both demand receipts from the <strong>Download</strong> option.
                </Step>
              </ol>
            </div>
          </details>

          <details
            id="bank-options"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 6
              </span>
              Bank Options Shown in IFHRMS
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <p className="mb-4 text-sm text-muted-foreground">
                On the IFHRMS (Kalanjiyam) payment screen, payment is online only. These six options appear in the dropdown:
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {bankOptions.map((bank) => (
                  <li
                    key={bank}
                    className="rounded-lg border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground"
                  >
                    {bank}
                  </li>
                ))}
              </ul>
            </div>
          </details>

          <details
            id="receipts"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 7
              </span>
              Downloading Receipts &amp; What Happens After Payment
            </summary>
            <div className="border-t border-border p-5 md:p-6">
              <h3 className="mb-3 font-serif text-xl">Downloading Your Receipts</h3>
              <ol className="flex flex-col gap-3">
                <Step num={1}>
                  Return to your application list under <strong>Building Plan Approval</strong> or <strong>Layout Approval</strong> and click the <strong>Download</strong> icon in the Action column.
                </Step>
                <Step num={2}>
                  After OSR payment, download the <strong>OSRA Fees Receipt</strong> (Government of Tamil Nadu E-Challan). After demand payment, download both <strong>Department Head</strong> and <strong>Government Head</strong> receipts (including Shelter Fee where applicable).
                </Step>
              </ol>
              <h3 className="mb-2 mt-6 font-serif text-xl">What Happens After Payment</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                <li><strong>After OSR payment:</strong> The file is forwarded to the concerned district officer for demand generation.</li>
                <li><strong>After demand payment:</strong> The file is forwarded to the concerned DTCP official for providing Planning Permission.</li>
              </ul>
            </div>
          </details>

          <details
            id="faq"
            className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <summary className="cursor-pointer list-none px-5 py-4 font-serif text-xl transition-colors hover:bg-muted/60 md:px-6 md:text-2xl">
              <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                Section 8
              </span>
              Frequently Asked Questions
            </summary>
            <div className="flex flex-col gap-2.5 border-t border-border p-5 md:p-6">
              <details className="rounded-lg border border-border bg-background p-4">
                <summary className="cursor-pointer text-sm font-semibold text-foreground">
                  1. Where do I start the payment process?
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  Start at the Tamil Nadu Single Window Portal: https://onlineppa.tn.gov.in. Log in with your existing account, or use New Applicant Registration to create one.
                </p>
              </details>
              <details className="rounded-lg border border-border bg-background p-4">
                <summary className="cursor-pointer text-sm font-semibold text-foreground">
                  2. What is the difference between &ldquo;Make SBI Payment&rdquo; and &ldquo;Make IFHRMS Payment&rdquo;?
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  Make SBI Payment is used for Department Head fees remitted to the respective DTCP office. Make IFHRMS Payment is used for OSR fees, Government Head fees, and Government Head Shelter fees through IFHRMS (Kalanjiyam).
                </p>
              </details>
              <details className="rounded-lg border border-border bg-background p-4">
                <summary className="cursor-pointer text-sm font-semibold text-foreground">
                  3. Can I pay offline using cash or a cheque through IFHRMS?
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  No. Payment on the IFHRMS (Kalanjiyam) screen is online only using one of the six listed bank options.
                </p>
              </details>
              <details className="rounded-lg border border-border bg-background p-4">
                <summary className="cursor-pointer text-sm font-semibold text-foreground">
                  4. What should I do if I already paid and am unsure whether to pay again?
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  If a payment succeeded, do not pay again. Fees once paid are not refunded. Contact the SWP helpdesk first for payment queries.
                </p>
              </details>
              <details className="rounded-lg border border-border bg-background p-4">
                <summary className="cursor-pointer text-sm font-semibold text-foreground">
                  5. Where can I download my E-Challan and demand receipts?
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  Open your application list under Building Plan Approval or Layout Approval and click the Download icon in the Action column.
                </p>
              </details>
            </div>
          </details>
        </div>

        <div className="mt-10 flex justify-end border-t border-border pt-8">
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
