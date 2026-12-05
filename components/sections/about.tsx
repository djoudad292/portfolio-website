import { Section } from '@/components/section'
import { SectionCard } from '@/components/section-card'
import { SectionHeading } from '@/components/section-heading'
import { Eyebrow } from '@/components/eyebrow'
import { EnquiryLink } from '@/components/enquiry-link'
import { ButtonLink } from '@/components/button'
import { ArrowRight } from 'lucide-react'
import { AGENCY_NAME } from '@/lib/positioning'

export function AboutSection() {
  return (
    <>
      <Section id="about">
        <SectionHeading
          eyebrow="About"
          title={AGENCY_NAME}
          description="We build full-stack web and mobile products, and measured AI systems — RAG, LangGraph, MCP — where every claim links to something you can open and re-run."
          size="4xl"
        />
      </Section>

      <Section className="pt-4 sm:pt-6">
        <SectionCard padding="lg">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-12">
            <div>
              <Eyebrow tone="brand">What we do</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">
                Full-stack software and AI engineering
              </h2>
              <p className="mt-4 max-w-[var(--prose-max)] text-base leading-relaxed text-muted-foreground">
                We build production web and mobile products, and AI systems that are
                measured before they are trusted: retrieval-augmented generation
                (RAG), LangGraph agent loops, and Model Context Protocol (MCP)
                servers — each one scored against real documents with the failures
                published alongside the scores.
              </p>
              <p className="mt-6 max-w-[var(--prose-max)] text-base leading-relaxed text-muted-foreground">
                The work on this site runs in production, not in a demo. Every
                case study states what the system does, the measured outcome, and
                the limit that applies. If we can't measure it, we don't ship it.
              </p>
            </div>

            <dl className="space-y-5 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Stack
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  Next.js, React, React Native, NestJS, PostgreSQL, LangGraph, pgvector, MCP,
                  vector search, tool-calling agents, TypeScript, Node.js
                </dd>
              </div>
              <div className="border-t border-border pt-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Specialty
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  Measured AI systems — retrieval scored against goldsets,
                  refusal rates, citation correctness, latency and cost, server-side
                  authorization — plus full-stack web and mobile delivery
                </dd>
              </div>
              <div className="border-t border-border pt-4">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Availability
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-sm text-foreground">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-success" />
                  </span>
                  Taking new projects
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Remote · UTC+1 · US-East overlap 8–11 AM ET
                </dd>
              </div>
            </dl>
          </div>
        </SectionCard>
      </Section>

      <Section>
        <SectionCard padding="lg">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
                Start with the audit
              </h2>
              <p className="mt-3 max-w-[var(--prose-max)] text-sm leading-relaxed text-muted-foreground sm:text-base">
                The free reliability audit measures your retrieval and agent
                system on your own documents. If you want to build afterwards,
                the audit comes off the price.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <EnquiryLink preset="audit" size="lg">
                Request the audit
                <ArrowRight className="size-4" aria-hidden />
              </EnquiryLink>
              <ButtonLink href="#work" variant="secondary" size="lg">
                See the case studies
              </ButtonLink>
            </div>
          </div>
        </SectionCard>
      </Section>
    </>
  )
}