import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

const stages = [
  ['01', 'Understand', 'Listen to your business context, goals, and constraints.', 'Initial Discovery Summary'],
  ['02', 'Analyze', 'Map current workflows, spreadsheets, and operational bottlenecks.', 'Process & Bottleneck Analysis'],
  ['03', 'Define', 'Establish clear problem boundaries, priorities, and practical scope.', 'Functional Scope Document'],
  ['04', 'Architect', 'Design the database structure, system integrations, and technical foundation.', 'System Architecture Plan'],
  ['05', 'Design', 'Create clean, usable interfaces tailored to the people who will actually use them.', 'UI/UX Wireframes & Prototypes'],
  ['06', 'Develop', 'Build the application modularly with clean, maintainable code.', 'Working Software Increments'],
  ['07', 'Validate', 'Test workflows against real operational scenarios, edge cases, and usability.', 'QA & Validation Sign-off'],
  ['08', 'Support', 'Deploy cleanly, onboard your team, and provide structured ongoing support.', 'Live System & Support Plan'],
];

export default function ApproachPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Our Approach | 8-Stage Engineering Methodology"
        description="From understanding your business to deployment and support: explore LaunchLink's disciplined 8-stage process."
        path="/approach"
      />

      <PageHero
        index="06"
        eyebrow="OUR APPROACH"
        title="From Business Understanding to Working Systems."
        description="Good software starts with understanding the business—not rushing to write code. Our 8-stage process adapts to each engagement's actual scope."
      />

      <Section theme="light">
        <div
          className="grid grid-cols-1 border-t border-l border-black/15 md:grid-cols-2 lg:grid-cols-4"
          data-reveal-group
        >
          {stages.map(([num, title, desc, deliv]) => (
            <div
              key={num}
              data-reveal-item
              className="group flex flex-col justify-between border-r border-b border-black/15 bg-light-primary p-6 md:p-7 transition-colors hover:bg-light-secondary"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#575652] group-hover:text-[#2938E8] transition-colors">
                    {num} /
                  </span>
                  <span className="h-1.5 w-1.5 bg-black/15 group-hover:bg-[#2938E8] transition-colors" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#111110]">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#575652]">{desc}</p>
              </div>
              <div className="mt-6 border-t border-black/10 pt-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#575652]">
                  DELIVERABLE
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-medium text-[#111110]">{deliv}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10" data-reveal>
          <Button to="/contact" variant="primary" arrow>
            Start with Stage 01: Understand
          </Button>
        </div>
      </Section>
    </div>
  );
}
