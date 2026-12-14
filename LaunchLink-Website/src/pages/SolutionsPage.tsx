import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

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
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Solutions | Workflow Digitization & Automation"
        description="Workflow digitization, business automation, inventory visibility, and system integration built around your operations."
        path="/solutions"
      />

      <PageHero
        index="04"
        eyebrow="SOLUTIONS"
        title="Practical Solutions for Operational Bottlenecks."
        description="Instead of forcing your business into rigid, generic software, we design solutions around how your operations actually work."
      />

      <Section theme="light">
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200"
          data-reveal-group
        >
          {solutions.map(([title, desc], idx) => (
            <div
              key={title}
              data-reveal-item
              className={`bg-white p-7 md:p-8 transition-colors hover:bg-slate-50/90 ${
                idx === solutions.length - 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-brand-primary">
                  SOL // 0{idx + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-xl font-semibold text-slate-900">{title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10" data-reveal>
          <Button to="/contact">Explore a Custom Solution →</Button>
        </div>
      </Section>
    </div>
  );
}
