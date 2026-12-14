import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { SeoHead } from '../components/seo/SeoHead';

const plannedTopics = [
  ['Business Process', 'When Spreadsheets Stop Working: Signs Your Business Needs Custom Software'],
  ['Manufacturing & Industrial', 'Digitizing Factory Floor Workflows Without Disrupting Production'],
  ['Distribution & Operations', 'Why B2B Distribution Ordering Needs More Than WhatsApp and Excel'],
  ['Custom Software & SaaS', 'Scoping a B2B SaaS MVP: How to Avoid Over-Engineering Version One'],
  ['Business Process', 'Custom Software vs. Off-the-Shelf ERP: A Practical Decision Framework'],
];

export default function InsightsPage() {
  return (
    <>
      <SeoHead
        title="Insights | Engineering & Operational Perspectives"
        description="Practical articles on business automation, manufacturing tech, distribution operations, and SaaS development."
        path="/insights"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">INSIGHTS</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Engineering & Operational Perspectives.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          Practical writing on business process improvement, custom software, industrial technology, and B2B SaaS engineering.
        </p>
      </Section>

      <Section theme="light">
        <h2 className="font-display text-2xl font-semibold">Upcoming Editorial Topics</h2>
        <p className="mt-2 text-sm text-slate-600">
          Planned article topics—not yet published.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plannedTopics.map(([cat, title]) => (
            <Card key={title} theme="light">
              <span className="font-mono text-xs text-brand-primary uppercase">{cat}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-4 font-mono text-xs text-slate-500">Status: Planned</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}

