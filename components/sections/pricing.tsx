import { Check, X } from 'lucide-react'

import {
  AGENCY_ANCHOR,
  AGENCY_ANCHOR_META,
  AUDIT_OFFER,
  PRICE_ANCHOR,
  PRICE_ANCHOR_NOTE,
} from '@/lib/positioning'
import { Section } from '@/components/section'
import { SectionCard } from '@/components/section-card'
import { SectionHeading } from '@/components/section-heading'
import { EnquiryLink } from '@/components/enquiry-link'
import type { EnquiryPreset } from '@/lib/enquiry'
import { cn } from '@/lib/utils'

const tiers: {
  label: string
  title: string
  price: string
  priceNote: string
  who: string
  bullets: string[]
  not: string
  cta: string
  preset: EnquiryPreset
  featured?: boolean
}[] = [
  {
    label: 'Entry',
    title: 'AI Reliability Audit',
    price: AUDIT_OFFER.price,
    priceNote: AUDIT_OFFER.duration,
    who: 'Teams shipping AI features who need an independent check before launch.',
    bullets: [
      'Precision, recall and F1 against a goldset built from your corpus',
      'Refusal rate on out-of-scope questions',
      'Citation correctness',
      'p50 / p95 latency and token cost',
      'Server-side authorization review',
      'A written report listing the failures',
    ],
    not: AUDIT_OFFER.terms,
    cta: 'Request the audit',
    preset: 'audit',
    featured: false,
  },
  {
    label: 'Build',
    title: 'Scoped Build',
    price: 'From $3,500',
    priceNote: '3–6 weeks · milestone-based',
    who: 'A deadline and a scope, with a real deliverable at the end of it.',
    bullets: [
      'Retrieval and document intelligence: extraction, sentence-aware chunking, embeddings, vector search on an HNSW index, answers with sources attached',
      'Tool-calling agents as LangGraph state machines — conditional routing, validated tool arguments, bounded loops',
      'Human handoff that carries the whole conversation, not a summary of it',
      'A committed test suite and a benchmark run against a goldset before handover',
      'Token and latency reporting wired in from the first milestone',
      'Source, deployment, documentation and a handover call',
    ],
    not: PRICE_ANCHOR_NOTE,
    cta: 'Scope a build',
    preset: 'build',
    featured: true,
  },
  {
    label: 'White-label',
    title: 'Delivery Capacity',
    price: AGENCY_ANCHOR,
    priceNote: AGENCY_ANCHOR_META,
    who: 'Software agencies and product studios with signed AI work and no one to deliver it.',
    bullets: [
      'You keep the client, the relationship and the margin',
      'We own the build end to end, under your brand, in your repo or ours',
      'Your name is on the proposal; our name is not in it',
      'Weekly delivery at your cadence',
      'Retrieval benchmarked against a goldset you approve',
      'Source and infrastructure transferred to your accounts',
    ],
    not: 'Not a sales call, and not a seat on your client-facing calls.',
    cta: 'Request a capacity conversation',
    preset: 'agency',
    featured: false,
  },
]

const exclusions = [
  'Model and cloud usage fees — billed by the provider, not by us',
  'Third-party licences (vector stores, transcription, telephony, payment providers)',
  'Ongoing maintenance after the 30-day defect window',
  'Work outside the agreed scope — quoted as a change order, never absorbed silently',
  'A platform subscription, a per-seat charge, or any dependency on us after handover',
]

const notFor = [
  'You want the cheapest credible option. There are cheaper ones; they will cost you more later.',
  'You want a quote before anyone looks at your data. Scoping without looking is guessing, and you\'d be paying for the guess.',
  'You want an accuracy figure guaranteed in advance. We will not commit to a number we haven\'t measured on your corpus.',
  'You have no deadline and no scope yet. Come back when you do — we\'d rather tell you that now than spend your time.',
]

/** Inclusions and exclusions use different markers so the two lists never
 *  read as the same kind of statement. */
function List({
  items,
  tone,
}: {
  items: string[]
  tone: 'include' | 'exclude'
}) {
  const Icon = tone === 'include' ? Check : X
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
        >
          <Icon
            aria-hidden
            className={cn(
              'mt-1 size-3.5 shrink-0',
              tone === 'include' ? 'text-primary' : 'text-muted-foreground/70',
            )}
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function PricingSection() {
  return (
    <>
      <Section id="pricing">
        <SectionHeading
          eyebrow="Pricing"
          title="A fixed price only means something if the edge of it is written down."
          description="Three tiers, one entry offer that costs you nothing, and a published list of what each one doesn't include. No hourly billing, no estimate that becomes a change order in week three."
          size="4xl"
        />
      </Section>

      {/* Tiers */}
      <Section className="pt-6 sm:pt-8">
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {tiers.map((t) => (
            <SectionCard
              key={t.title}
              padding="md"
              className={cn(
                'flex flex-col',
                // The featured tier is marked by a stronger border and a small
                // label — not by a glow or a coloured shadow.
                t.featured
                  ? 'border-primary/50 bg-accent/40'
                  : 'border-border',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {t.label}
                </p>
                {t.featured && (
                  <span className="rounded-sm bg-primary/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
                    Most common
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-display text-xl tracking-tight">{t.title}</h2>

              <p className="mt-4 font-display text-3xl tracking-tight">{t.price}</p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">
                {t.priceNote}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t.who}
              </p>

              <div className="mt-6 flex-1">
                <List items={t.bullets} tone="include" />
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <List items={[t.not]} tone="exclude" />
              </div>

              <EnquiryLink
                preset={t.preset}
                variant={t.featured ? 'primary' : 'secondary'}
                className="mt-6 w-full"
              >
                {t.cta}
              </EnquiryLink>
            </SectionCard>
          ))}
        </div>
      </Section>

      {/* Exclusions */}
      <Section>
        <SectionHeading
          title="Not included — published rather than discovered"
          description="Every line below is a cost that would otherwise surface in week three as a surprise. They are written down here instead."
        />
        <SectionCard padding="md" className="mt-8">
          <List items={exclusions} tone="exclude" />
        </SectionCard>
      </Section>

      {/* Rationale */}
      <Section>
        <SectionHeading title="Why it costs what it costs" />
        <div className="mt-6 max-w-[var(--prose-max)] space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            The variable is not how long we take — it&rsquo;s what breaks if we get it wrong.
            Retrieval that quietly returns the wrong chunk, a tool call that executes an
            unvalidated argument, a handoff that arrives without the conversation attached:
            each one is cheap to build and expensive to discover in production, which is why
            the measurement work is inside the price rather than bolted on afterwards.
          </p>
          <p>
            A cheaper quote can still carry a higher total cost, and a higher fee does not
            prove better results. Compare the same scope, the same acceptance criteria and
            the same handover. If a tier above doesn&rsquo;t fit, the one below will be quoted
            honestly rather than padded up to reach it.
          </p>
        </div>
        <p className="mt-6 font-mono text-xs text-muted-foreground">
          {PRICE_ANCHOR} · quoted after the audit, once the scope is real.
        </p>
      </Section>

      {/* Not for you */}
      <Section>
        <SectionHeading title="This is not for you if…" />
        <SectionCard padding="md" className="mt-8">
          <List items={notFor} tone="exclude" />
          <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
            We&rsquo;d rather lose the sale here than three weeks in.
          </p>
        </SectionCard>
      </Section>

      {/* Closing */}
      <Section>
        <SectionCard padding="lg">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
                Start with the audit. It costs nothing and it settles most of it.
              </h2>
              <p className="mt-3 max-w-[var(--prose-max)] text-sm leading-relaxed text-muted-foreground sm:text-base">
                {AUDIT_OFFER.duration} on your own documents, a written report you keep either
                way, and a fixed price afterwards if you want to go further. If the answer is
                that you don&rsquo;t need a build, that&rsquo;s what the report says.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <EnquiryLink preset="audit" size="lg">
                Request the audit
              </EnquiryLink>
              <EnquiryLink preset="agency" variant="secondary" size="lg">
                White-label delivery
              </EnquiryLink>
            </div>
          </div>
        </SectionCard>
      </Section>
    </>
  )
}