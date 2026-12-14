import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

const services = [
  {
    title: 'Custom Software Development',
    what: 'Designing and building software applications tailored to your exact operational rules, roles, and workflows.',
    problems: 'Outgrowing spreadsheets, rigid off-the-shelf software, or manual multi-step processes.',
    deliverables: 'Requirements spec, system architecture, web application, user documentation.',
  },
  {
    title: 'Business Process Improvement',
    what: 'Analyzing how work currently moves through your business to remove bottlenecks before digitizing.',
    problems: 'Duplicate data entry, unclear handoffs, and slow reporting cycles.',
    deliverables: 'Current-state workflow map, bottleneck report, digitization roadmap.',
  },
  {
    title: 'Industrial & Operational Solutions',
    what: 'Practical software systems for production, inventory, dispatch, and floor-to-office visibility.',
    problems: 'Disconnected factory floor logs, delayed stock updates, and manual production reporting.',
    deliverables: 'Operational dashboard, inventory/production tracking module, reporting views.',
  },
  {
    title: 'SaaS & Product Development',
    what: 'Turning a validated business or startup idea into a structured, scalable B2B SaaS product or MVP.',
    problems: 'Unclear technical scope, over-engineered first versions, or stalled product ideas.',
    deliverables: 'Product scope, database & API architecture, working MVP application.',
  },
  {
    title: 'System Architecture & Integration',
    what: 'Designing clean database structures and connecting disconnected software tools so data flows reliably.',
    problems: 'Data silos between billing, inventory, CRM, and spreadsheets.',
    deliverables: 'Architecture diagram, database schema, API/webhook integration layer.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services | Custom Software, SaaS & Process Improvement"
        description="Custom software development, business process improvement, industrial solutions, SaaS MVPs, and system integration."
        path="/services"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">SERVICES</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Software & Systems Engineering Services.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          Practical engineering grounded in business process understanding—designed for businesses that need reliable systems, not generic templates.
        </p>
      </Section>

      <Section theme="light">
        <div className="space-y-6">
          {services.map((s, idx) => (
            <Card key={s.title} theme="light">
              <span className="font-mono text-xs text-brand-primary">0{idx + 1} /</span>
              <h2 className="mt-1 font-display text-2xl font-semibold">{s.title}</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-sm text-slate-600">
                <div>
                  <p className="font-semibold text-slate-900">What it means</p>
                  <p className="mt-1">{s.what}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Problems addressed</p>
                  <p className="mt-1">{s.problems}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Potential deliverables</p>
                  <p className="mt-1">{s.deliverables}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/contact">Request Software Development →</Button>
        </div>
      </Section>
    </>
  );
}

