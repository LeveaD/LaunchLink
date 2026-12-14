import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

const sectors = [
  {
    name: 'Manufacturing',
    challenges:
      'Paper-based job cards, disconnected floor-to-office reporting, and delayed raw material visibility.',
    opportunities:
      'Lightweight production tracking, inventory movement logs, and real-time order status dashboards.',
  },
  {
    name: 'Distribution & Wholesale',
    challenges:
      'Manual order taking over phone/WhatsApp, pricing/stock errors, and slow dispatch coordination.',
    opportunities:
      'Structured B2B ordering portals, live stock visibility, and automated order-to-dispatch handoffs.',
  },
  {
    name: 'Retail',
    challenges:
      'Disconnected POS, inventory, and supplier reordering; manual end-of-day reconciliation.',
    opportunities:
      'Unified stock alerts, supplier order tracking, and simplified daily reporting.',
  },
  {
    name: 'Small & Medium Businesses (SMEs)',
    challenges:
      'Outgrowing spreadsheets, paying for bloated enterprise software, or relying on manual approvals.',
    opportunities:
      'Focused custom applications built around your exact team size and workflow.',
  },
  {
    name: 'Startups',
    challenges:
      'Translating a domain insight into a working software product without burning time on the wrong architecture.',
    opportunities:
      'Disciplined MVP scoping, clean SaaS architecture, and rapid iterative engineering.',
  },
];

export default function IndustriesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Industries | Manufacturing, Distribution, Retail & SMEs"
        description="Practical software solutions tailored for manufacturing, wholesale distribution, retail, SMEs, and startups."
        path="/industries"
      />

      <PageHero
        index="03"
        eyebrow="INDUSTRIES"
        title="Technology Grounded in Industry Reality."
        description="Examples below represent illustrative possibilities and solution directions—not claimed past client projects."
      />

      <Section theme="light">
        <div className="space-y-8" data-reveal-group>
          {sectors.map((sec, idx) => (
            <div
              key={sec.name}
              data-reveal-item
              className="rounded-[2px] border border-black/15 bg-light-primary"
            >
              <div className="flex items-center justify-between border-b border-black/15 px-6 py-4 md:px-8">
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111110] sm:text-2xl">
                  {sec.name}
                </h2>
                <span className="font-mono text-xs text-[#2938E8]">
                  SEC // 0{idx + 1}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-black/15">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#575652]">
                    Operational Challenges
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#575652]">{sec.challenges}</p>
                </div>
                <div className="bg-dark-card p-6 md:p-8 text-[#F2F0EA]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9891]">
                    Technology Opportunities
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F2F0EA]">
                    {sec.opportunities}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10" data-reveal>
          <Button to="/contact" variant="primary" arrow>
            Discuss Your Sector Context
          </Button>
        </div>
      </Section>
    </div>
  );
}
