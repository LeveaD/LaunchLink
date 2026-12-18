import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    title: 'Custom Software Development',
    what: 'Applications tailored to your exact operational rules and roles.',
    problems: 'Spreadsheet overload, rigid off-the-shelf tools.',
    deliverables: 'Requirements spec, schema, web application.',
  },
  {
    title: 'Business Process Improvement',
    what: 'Audit and simplify manual handoffs before digitizing.',
    problems: 'Duplicate entry, slow reporting, unclear handoffs.',
    deliverables: 'Workflow map, bottleneck report, roadmap.',
  },
  {
    title: 'Industrial & Operational Solutions',
    what: 'Live software for production, stock, and dispatch visibility.',
    problems: 'Paper floor logs, delayed stock and job-card updates.',
    deliverables: 'Floor dashboard, batch logs, reporting views.',
  },
  {
    title: 'SaaS & Product Development',
    what: 'Structured scoping and MVP engineering for B2B products.',
    problems: 'Unclear scope, over-engineered v1 builds.',
    deliverables: 'Product scope, API architecture, working MVP.',
  },
  {
    title: 'System Architecture & Integration',
    what: 'Clean database design and API bridges across existing tools.',
    problems: 'Data silos across billing, inventory, and CRM.',
    deliverables: 'Architecture diagram, schema, API sync layer.',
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
        description="Practical engineering grounded in real operational workflows—no generic templates."
      />

      <Section theme="light">
        <div className="divide-y divide-black/15 border-y border-black/15" data-reveal-group>
          {services.map((s, idx) => (
            <div
              key={s.title}
              data-reveal-item
              className="group transition-colors hover:bg-light-secondary/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 px-4 py-5 md:px-6">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-semibold text-[#575652] group-hover:text-[#2938E8] transition-colors">
                    0{idx + 1} /
                  </span>
                  <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111110] sm:text-2xl">
                    {s.title}
                  </h2>
                </div>
                <span
                  data-scramble-enter
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]"
                >
                  SPEC // SVC.0{idx + 1}
                </span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-black/10 md:grid-cols-3 md:divide-x md:divide-y-0 text-sm">
                <div className="p-4 md:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#575652]">
                    What it means
                  </p>
                  <p className="mt-2 leading-relaxed text-[#111110]">{s.what}</p>
                </div>
                <div className="p-4 md:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#575652]">
                    Problems addressed
                  </p>
                  <p className="mt-2 leading-relaxed text-[#575652]">{s.problems}</p>
                </div>
                <div className="bg-light-secondary/50 p-4 md:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2938E8]">
                    Potential deliverables
                  </p>
                  <p className="mt-2 leading-relaxed text-[#111110]">{s.deliverables}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          data-reveal
          className="mt-12 flex flex-col justify-between gap-6 border border-black/15 bg-light-secondary p-6 md:flex-row md:items-center md:p-8"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
              ENGAGEMENT INTAKE
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-[#111110]">
              Ready to map your operational bottlenecks?
            </p>
          </div>
          <Button to="/contact" variant="primary" arrow>
            Discuss Your Project
          </Button>
        </div>
      </Section>
    </div>
  );
}
