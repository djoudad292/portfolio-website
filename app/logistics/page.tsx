import { Section } from '@/components/section'
import { SectionWrapper } from '@/components/section'
import { SectionHeading } from '@/components/section-heading'
import { SectionCard } from '@/components/section-card'
import { ButtonLink } from '@/components/button'

export const metadata = {
  title: 'Logistics receiving & document reconciliation — Djaouad Frih',
  description:
    'AI & software engineering for logistics receiving: reconcile purchase orders, packing lists and delivery notes with deterministic checks and human review.',
}

export default function LogisticsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Section>
        <SectionHeading
          eyebrow="Logistics · Receiving & documents"
          title="Intelligent receiving and document reconciliation"
          description="Custom engineering for warehouse and inbound-ops teams: compare purchase orders, packing lists and delivery notes, surface exceptions with reason codes, and keep a review trail — without replacing your WMS/ERP."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/#audit">Request a scoped receiving-document review</ButtonLink>
          <ButtonLink href="/#work">See selected work</ButtonLink>
        </div>
      </Section>

      <Section id="problem">
        <SectionHeading
          eyebrow="The problem"
          title="Receiving runs on documents that rarely match"
          description="Purchase orders, packing lists and delivery notes arrive in different formats. SKUs and units drift. Short packs and unlisted items are caught late — or not at all. The cost is admin time, inventory accuracy, dock dwell and freight claims."
        />
      </Section>

      <Section id="offer">
        <SectionHeading
          eyebrow="The offer"
          title="Intelligent Receiving & Document Reconciliation"
          description="A fixed-scope build, not a generic AI demo."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Ingest PO, packing list and delivery note data (structured first; PDF/OCR is a separate, scoped increment).',
            'Normalize SKUs, quantities and units with an explicit review path for low confidence.',
            'Match lines across documents and detect missing lines, quantity/unit/price differences, unlisted SKUs and duplicates.',
            'Produce a prioritized exception report with reason codes and severity.',
            'Human review: accept, reject or escalate, with notes.',
            'Export (CSV/JSON) and an audit trail of reviews.',
          ].map((item) => (
            <SectionCard key={item} padding="md">
              <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
            </SectionCard>
          ))}
        </div>
      </Section>

      <Section id="fit">
        <SectionHeading
          eyebrow="Who it is for"
          title="Fit and limits"
          description="3PLs, warehouse operators and distributors with frequent inbound receipts. Freight and trade/compliance verticals are later, scoped separately."
        />
        <SectionCard padding="md">
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Not a replacement for your core WMS/ERP/TMS.</li>
            <li>No automatic unit conversion without verified master data.</li>
            <li>AI/OCR can be wrong; low-confidence items route to human review.</li>
            <li>Integration and live-document processing are scoped separately.</li>
            <li>The demonstration uses synthetic documents only; no client results are claimed.</li>
          </ul>
        </SectionCard>
      </Section>

      <Section id="contact">
        <SectionHeading
          eyebrow="Next step"
          title="Tell me about your receiving process"
          description="Document types, weekly volume, current system, and the exception that costs the most. I will respond with a scoped next step — including a recommendation not to build if that is the honest answer."
        />
        <div className="mt-6">
          <ButtonLink href="/#audit">Request a scoped receiving-document review</ButtonLink>
        </div>
      </Section>
    </main>
  )
}