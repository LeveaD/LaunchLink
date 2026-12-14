import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

const plannedTopics = [
  ['Business Process', 'When Spreadsheets Stop Working: Signs Your Business Needs Custom Software'],
  ['Manufacturing & Industrial', 'Digitizing Factory Floor Workflows Without Disrupting Production'],
  ['Distribution & Operations', 'Why B2B Distribution Ordering Needs More Than WhatsApp and Excel'],
  ['Custom Software & SaaS', 'Scoping a B2B SaaS MVP: How to Avoid Over-Engineering Version One'],
  ['Business Process', 'Custom Software vs. Off-the-Shelf ERP: A Practical Decision Framework'],
];

export default function InsightsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Insights | Engineering & Operational Perspectives"
        description="Practical articles on business automation, manufacturing tech, distribution operations, and SaaS development."
        path="/insights"
      />

      <PageHero
        index="08"
        eyebrow="INSIGHTS"
        title="Engineering & Operational Perspectives."
        description="Practical writing on business process improvement, custom software, industrial technology, and B2B SaaS engineering."
      />

      <Section theme="light">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              EDITORIAL QUEUE
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Upcoming Editorial Topics
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500">
            Planned article topics—not yet published.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6" data-reveal-group>
          {plannedTopics.map(([cat, title], idx) => (
            <Card
              key={title}
              theme="light"
              className={`flex flex-col justify-between ${
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <div data-reveal-item>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-brand-primary uppercase tracking-wider">
                    {cat}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">0{idx + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-slate-900">
                  {title}
                </h3>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="font-mono text-xs text-slate-500">Status: Planned</span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true" />
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
