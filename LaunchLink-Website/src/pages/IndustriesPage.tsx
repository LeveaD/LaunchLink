import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

const sectors = [
  {
    name: 'Manufacturing',
    challenges: 'Paper-based job cards, disconnected floor-to-office reporting, and delayed raw material visibility.',
    opportunities: 'Lightweight production tracking, inventory movement logs, and real-time order status dashboards.',
  },
  {
    name: 'Distribution & Wholesale',
    challenges: 'Manual order taking over phone/WhatsApp, pricing/stock errors, and slow dispatch coordination.',
    opportunities: 'Structured B2B ordering portals, live stock visibility, and automated order-to-dispatch handoffs.',
  },
  {
    name: 'Retail',
    challenges: 'Disconnected POS, inventory, and supplier reordering; manual end-of-day reconciliation.',
    opportunities: 'Unified stock alerts, supplier order tracking, and simplified daily reporting.',
  },
  {
    name: 'Small & Medium Businesses (SMEs)',
    challenges: 'Outgrowing spreadsheets, paying for bloated enterprise software, or relying on manual approvals.',
    opportunities: 'Focused custom applications built around your exact team size and workflow.',
  },
  {
    name: 'Startups',
    challenges: 'Translating a domain insight into a working software product without burning time on the wrong architecture.',
    opportunities: 'Disciplined MVP scoping, clean SaaS architecture, and rapid iterative engineering.',
  },
];

export default function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries | Manufacturing, Distribution, Retail & SMEs"
        description="Practical software solutions tailored for manufacturing, wholesale distribution, retail, SMEs, and startups."
        path="/industries"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">INDUSTRIES</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Technology Grounded in Industry Reality.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          Examples below represent illustrative possibilities and solution directions—not claimed past client projects.
        </p>
      </Section>

      <Section theme="light">
        <div className="space-y-6">
          {sectors.map((sec) => (
            <Card key={sec.name} theme="light">
              <h2 className="font-display text-2xl font-semibold">{sec.name}</h2>
              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 text-sm text-slate-600">
                <div>
                  <p className="font-semibold text-slate-900">Operational Challenges</p>
                  <p className="mt-1">{sec.challenges}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Technology Opportunities</p>
                  <p className="mt-1">{sec.opportunities}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/contact">Discuss Your Industry Challenge →</Button>
        </div>
      </Section>
    </>
  );
}

