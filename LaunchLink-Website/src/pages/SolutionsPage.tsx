import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

const solutions = [
  ['Workflow Digitization', 'Turning paper forms, verbal handoffs, and scattered spreadsheets into structured digital workflows.'],
  ['Business Process Automation', 'Automating routine notifications, calculations, and data transfers between tools.'],
  ['Data Management & Reporting', 'Structuring operational data cleanly so daily order, dispatch, and stock reports are available on demand.'],
  ['Inventory & Operational Management', 'Practical tracking systems tailored to your specific units, batches, or locations.'],
  ['Business System Integration', 'Connecting existing billing, inventory, and CRM tools via APIs so data stays synchronized.'],
  ['Custom Business Applications', 'Purpose-built web or internal applications engineered for your exact business rules.'],
  ['Digital Product & Platform Development', 'End-to-end scoping, architecture, and MVP engineering for new B2B platforms.'],
];

export default function SolutionsPage() {
  return (
    <>
      <SeoHead
        title="Solutions | Workflow Digitization & Automation"
        description="Workflow digitization, business automation, inventory visibility, and system integration built around your operations."
        path="/solutions"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">SOLUTIONS</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Practical Solutions for Operational Bottlenecks.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          Instead of forcing your business into rigid, generic software, we design solutions around how your operations actually work.
        </p>
      </Section>

      <Section theme="light">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {solutions.map(([title, desc], idx) => (
            <Card key={title} theme="light">
              <span className="font-mono text-xs text-brand-primary">0{idx + 1}</span>
              <h2 className="mt-1 font-display text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-slate-600">{desc}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/contact">Explore a Custom Solution →</Button>
        </div>
      </Section>
    </>
  );
}

