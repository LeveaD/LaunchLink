import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

const solutions = [
  ['Workflow Digitization', 'Replace paper logs and scattered spreadsheets with structured digital flows.'],
  ['Business Process Automation', 'Automate routine alerts, calculations, and tool-to-tool handoffs.'],
  ['Data Management & Reporting', 'Instant visibility into orders, dispatch, and stock levels.'],
  ['Inventory & Operational Management', 'Track units, batches, and locations in real time.'],
  ['Business System Integration', 'Sync billing, inventory, and CRM via clean APIs.'],
  ['Custom Business Applications', 'Purpose-built internal or web apps matching your exact rules.'],
  ['Digital Product & Platform Development', 'End-to-end scoping, architecture, and MVP delivery for B2B platforms.'],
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
        description="Software tailored to how your operations actually work—never the other way around."
      />

      <Section theme="light">
        <div
          className="grid grid-cols-1 border-t border-l border-black/15 md:grid-cols-2 group/sols"
          data-reveal-group
        >
          {solutions.map(([title, desc], idx) => (
            <div
              key={title}
              data-reveal-item
              className={`border-r border-b border-black/15 bg-light-primary p-7 md:p-9 transition-all hover:bg-light-secondary lg:group-hover/sols:opacity-50 hover:!opacity-100 ${
                idx === solutions.length - 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#575652]">
                  SOL // 0{idx + 1}
                </span>
                <span className="h-1.5 w-1.5 bg-black/20" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#111110]">
                {title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#575652]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10" data-reveal>
          <Button to="/contact" variant="primary" arrow>
            Explore a Custom Solution
          </Button>
        </div>
      </Section>
    </div>
  );
}
