import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { Section } from '@/components/section'
import { SectionCard } from '@/components/section-card'
import { SectionHeading } from '@/components/section-heading'
import { ButtonLink } from '@/components/button'
import { Eyebrow } from '@/components/eyebrow'

import { AboutSection } from '@/components/sections/about'
import { AuditSection } from '@/components/sections/audit'
import { BenchmarkSection } from '@/components/sections/benchmark'
import { ContactSection } from '@/components/sections/contact'
import { PricingSection } from '@/components/sections/pricing'
import { WorkSection } from '@/components/sections/work'

import { AUDIT_OFFER, PRICE_ANCHOR, TIMEZONE_CLAIM, AGENCY_NAME, AGENCY_TAGLINE } from '@/lib/positioning'

export const metadata: Metadata = {
  title: `${AGENCY_NAME} | ${AGENCY_TAGLINE}`,
  description:
    'We build retrieval layers and agent loops that run on your existing Postgres estate and monolith, scored against your own documents before a single prompt is written. Fixed price. Full builds start at $3,500.',
  alternates: { canonical: 'https://djaouad.is-a.dev' },
}

const process = [
  {
    step: '01',
    title: 'Free audit',
    body: 'One week, target. Scored against your documents. No call required first.',
  },
  {
    step: '02',
    title: 'Fixed-price scope',
    body: 'The audit becomes a written spec with acceptance criteria and a deploy-gating eval.',
  },
  {
    step: '03',
    title: 'Build and handover',
    body: 'Source in your repo, docs, credentials, and 30 days to find defects.',
  },
]

const dontDo = [
  "We're not a full-service digital agency.",
  "We don't take work where we're the cheapest credible option.",
  "We don't start engagements without written scope and acceptance criteria.",
  "We'll tell you if your project is a SaaS subscription rather than a build.",
]

/**
 * The whole site. One document, no sub-routes.
 *
 * Order follows how a buyer actually decides: what this is, proof it has been
 * done, proof it is measured, the low-risk way in, how the work runs, what it
 * costs, what is out of scope, then the form.
 */
export default function Home() {
  return (
    <main>
      {/* ---------------------------------------------------------------- Hero */}
      <Section className="pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <Eyebrow>Measured AI systems · Full-stack engineering · Fixed price</Eyebrow>

            <h1 className="mt-6 font-display text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
              Your AI support agent should be measured before you trust it. We build it that way.
            </h1>

            <p className="mt-6 max-w-[var(--prose-max)] text-lg leading-relaxed text-muted-foreground">
              We build retrieval layers and agent loops that run on your existing Postgres
              estate and monolith, scored against your own documents before a single prompt
              is written. Fixed price. {PRICE_ANCHOR}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#audit" size="lg">
                Get the free reliability audit
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink
                href="https://www.linkedin.com/in/djaouad-frih"
                external
                variant="secondary"
                size="lg"
              >
                LinkedIn (Owner)
                <ArrowUpRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>

            <p className="mt-6 font-mono text-xs leading-relaxed text-muted-foreground">
              One week, target. Scored against your documents. No call required first.
              <br className="hidden sm:block" /> Failures are published alongside the scores.
            </p>
          </div>

          {/* At-a-glance panel. Uses the wide column the hero would otherwise
              leave empty, and puts the commercial facts where they are read. */}
          <SectionCard padding="md" className="lg:mt-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              At a glance
            </p>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Entry offer
                </dt>
                <dd className="mt-1 font-display text-2xl tracking-tight">
                  {AUDIT_OFFER.price}
                  <span className="ml-2 font-sans text-sm text-muted-foreground">
                    {AUDIT_OFFER.duration}
                  </span>
                </dd>
              </div>
              <div className="border-t border-border pt-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Full builds
                </dt>
                <dd className="mt-1 font-display text-2xl tracking-tight text-primary">
                  From $3,500
                </dd>
              </div>
              <div className="border-t border-border pt-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Availability
                </dt>
                <dd className="mt-2 flex items-center gap-2 text-sm text-foreground">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-success" />
                  </span>
                  Taking new projects
                </dd>
                <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {TIMEZONE_CLAIM}
                </dd>
              </div>
            </dl>
          </SectionCard>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- Who this is */}
      <AboutSection />

      {/* ------------------------------------------------- Proof: what exists */}
      <WorkSection />

      {/* ------------------------------------------- Proof: that it is measured */}
      <BenchmarkSection />

      {/* ------------------------------------------------ Low-risk way in */}
      <AuditSection />

      {/* ------------------------------------------------------ How it works */}
      <Section id="process">
        <SectionHeading eyebrow="How it works" title="Three steps, no discovery theatre" />

        <ol className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-12">
          {process.map((p) => (
            <li key={p.step}>
              <SectionCard padding="md" className="h-full">
                <span className="font-mono text-xs text-primary">{p.step}</span>
                <h3 className="mt-3 font-display text-xl tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </SectionCard>
            </li>
          ))}
        </ol>
      </Section>

      {/* -------------------------------------------------------- What it costs */}
      <PricingSection />

      {/* --------------------------------------------------- Scope discipline */}
      <Section id="scope">
        <SectionCard padding="lg">
          <SectionHeading
            as="h2"
            eyebrow="Scope discipline"
            title="What we don't do"
            size="2xl"
          />
          <ul className="mt-6 space-y-3">
            {dontDo.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span aria-hidden className="mt-0.5 font-mono text-xs text-destructive">
                  ×
                </span>
                {d}
              </li>
            ))}
          </ul>
        </SectionCard>
      </Section>

      {/* ------------------------------------------------------------ The form */}
      <ContactSection />
    </main>
  )
}