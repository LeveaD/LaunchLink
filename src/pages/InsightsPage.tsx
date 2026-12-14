import { useRef } from 'react';
import { Section } from '../components/ui/Section';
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
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              EDITORIAL QUEUE
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#111110] sm:text-3xl">
              Upcoming Editorial Topics
            </h2>
          </div>
          <p className="font-mono text-xs text-[#575652]">
            Planned article topics—not yet published.
          </p>
        </div>

        <div
          className="mt-8 grid grid-cols-1 border-t border-l border-black/15 md:grid-cols-2 lg:grid-cols-6"
          data-reveal-group
        >
          {plannedTopics.map(([cat, title], idx) => (
            <div
              key={title}
              data-reveal-item
              className={`flex flex-col justify-between border-r border-b border-black/15 bg-light-primary p-6 md:p-8 transition-colors hover:bg-light-secondary ${
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#2938E8]">
                    {cat}
                  </span>
                  <span className="font-mono text-[11px] text-[#575652]">0{idx + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-[#111110]">
                  {title}
                </h3>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-3">
                <span className="font-mono text-xs text-[#575652]">Status: Planned</span>
                <span className="h-1.5 w-1.5 bg-black/25" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
