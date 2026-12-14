import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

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
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Services | Custom Software, SaaS & Process Improvement"
        description="Custom software development, business process improvement, industrial solutions, SaaS MVPs, and system integration."
        path="/services"
      />

      <PageHero
        index="02"
        eyebrow="SERVICES"
        title="Software & Systems Engineering Services."
        description="Practical engineering grounded in business process understanding—designed for businesses that need reliable systems, not generic templates."
      />

      <Section theme="light">
        <div className="space-y-6" data-reveal-group>
          {services.map((s, idx) => (
            <div
              key={s.title}
              data-reveal-item
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-4 md:px-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-brand-primary">
                    0{idx + 1} /
                  </span>
                  <h2 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl">
                    {s.title}
                  </h2>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  SPEC // SVC-0{idx + 1}
                </span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 text-sm text-slate-600">
                <div className="p-6 md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    What it means
                  </p>
                  <p className="mt-2 leading-relaxed text-slate-700">{s.what}</p>
                </div>
                <div className="p-6 md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Problems addressed
                  </p>
                  <p className="mt-2 leading-relaxed text-slate-700">{s.problems}</p>
                </div>
                <div className="bg-slate-50/50 p-6 md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand-primary">
                    Potential deliverables
                  </p>
                  <p className="mt-2 leading-relaxed text-slate-800">{s.deliverables}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8" data-reveal>
          <p className="text-sm font-medium text-slate-700">
            Not sure which service scope fits your current bottleneck? Let&apos;s map it together.
          </p>
          <Button to="/contact">Request Software Development →</Button>
        </div>
      </Section>
    </div>
  );
}
