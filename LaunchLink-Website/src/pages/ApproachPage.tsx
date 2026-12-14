import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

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
  return (
    <>
      <SeoHead
        title="Our Approach | 8-Stage Engineering Methodology"
        description="From understanding your business to deployment and support: explore LaunchLink's disciplined 8-stage process."
        path="/approach"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">OUR APPROACH</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          From Business Understanding to Working Systems.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          Good software starts with understanding the business—not rushing to write code. Our 8-stage process adapts to each engagement&apos;s actual scope.
        </p>
      </Section>

      <Section theme="light">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stages.map(([num, title, desc, deliv]) => (
            <Card key={num} theme="light">
              <span className="font-mono text-xs text-brand-primary">{num} /</span>
              <h2 className="mt-1 font-display text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-slate-600">{desc}</p>
              <p className="mt-4 font-mono text-[11px] text-slate-500">Deliverable: {deliv}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/contact">Start with Stage 01: Understand →</Button>
        </div>
      </Section>
    </>
  );
}

