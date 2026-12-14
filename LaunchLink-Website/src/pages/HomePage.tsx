import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';
import { WebGLHeroHeading } from '../components/webgl/WebGLHeroHeading';
import { WebGLRevealCardGrid } from '../components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../config/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const HERO_HEADLINE_LINES = [
  'Practical Software &',
  'Systems Engineered for',
  'Real Business Operations.',
];

const HERO_COORDINATES = [
  { num: '01', label: 'DIAGNOSE', detail: 'Workflow audits' },
  { num: '02', label: 'ARCHITECT', detail: 'Data schemas' },
  { num: '03', label: 'DELIVER', detail: 'Working software' },
];

const operationalProblems = [
  {
    code: '01',
    tag: 'FRAGMENTATION',
    title: 'Spreadsheet Overload',
    desc: 'Critical inventory, order, and production data trapped in disconnected files.',
  },
  {
    code: '02',
    tag: 'MANUAL LATENCY',
    title: 'Manual Re-Entry',
    desc: 'Teams wasting hours copying numbers between billing, dispatch, and accounting.',
  },
  {
    code: '03',
    tag: 'TOOL RIGIDITY',
    title: 'Rigid Off-the-Shelf Tools',
    desc: 'Generic software that forces your business to change how it operates.',
  },
  {
    code: '04',
    tag: 'SCOPE DRIFT',
    title: 'Unvalidated Product Ideas',
    desc: 'Startups building features before confirming the core architecture and workflow.',
  },
];

const services = [
  {
    code: 'SVC.01',
    title: 'Custom Software Development',
    summary:
      'Tailored applications built for your exact operational workflows—replacing fragile spreadsheets and workarounds with dependable systems.',
    deliverables: ['Requirements Spec', 'Clean Schema', 'Web App'],
    scope: 'Full discovery mapping, normalized data architecture, role-based permissions, and production deployment.',
  },
  {
    code: 'SVC.02',
    title: 'Business Process Improvement',
    summary:
      'Mapping and simplifying manual processes before digitizing them—removing duplicate entry and slow handoffs first.',
    deliverables: ['Workflow Map', 'Bottleneck Audit', 'Digitization Plan'],
    scope: 'Root-cause friction diagnostics across billing, purchasing, inventory, and reporting chains.',
  },
  {
    code: 'SVC.03',
    title: 'Industrial & Operational Solutions',
    summary:
      'Practical software for manufacturing, inventory, and floor-to-office visibility.',
    deliverables: ['Floor Dashboards', 'Batch Logs', 'Stock Telemetry'],
    scope: 'Job card tracking, material movement ledgers, and live order visibility built for industrial floors.',
  },
  {
    code: 'SVC.04',
    title: 'SaaS & Product Development',
    summary:
      'Scoping, architecture, and MVP engineering for startups and new digital products.',
    deliverables: ['Product Scope', 'API Architecture', 'Working MVP'],
    scope: 'Focused first-release architecture with clean multi-tenant foundations and predictable iteration cycles.',
  },
  {
    code: 'SVC.05',
    title: 'System Architecture & Integration',
    summary:
      'Connecting disconnected tools into a reliable, unified workflow.',
    deliverables: ['System Diagram', 'Schema Contract', 'API Bridge'],
    scope: 'Automated synchronization between accounting, CRM, ordering, and fulfillment endpoints.',
  },
];

const industries = [
  {
    id: 'manufacturing',
    code: '01',
    label: 'Manufacturing',
    focus: 'Production & Floor Visibility',
    summary:
      'Lightweight production tracking, inventory movement logs, and floor-to-office visibility without disrupting operations.',
    metricLabel: 'PRIMARY DOMAIN // JOB CARDS & MATERIAL LEDGERS',
  },
  {
    id: 'distribution',
    code: '02',
    label: 'Distribution & Wholesale',
    focus: 'B2B Ordering & Dispatch',
    summary:
      'Structured B2B ordering portals, live stock visibility, and automated order-to-dispatch handoffs.',
    metricLabel: 'PRIMARY DOMAIN // SKU INVENTORY & DISPATCH SYNC',
  },
  {
    id: 'retail',
    code: '03',
    label: 'Retail',
    focus: 'Inventory & Supplier Flow',
    summary:
      'Connected inventory alerts, supplier reordering workflows, and clear daily operational summaries.',
    metricLabel: 'PRIMARY DOMAIN // REORDER RULES & RECONCILIATION',
  },
  {
    id: 'smes',
    code: '04',
    label: 'SMEs',
    focus: 'Bespoke Operations',
    summary:
      'Focused systems built around how your team actually works—not bloated enterprise platforms.',
    metricLabel: 'PRIMARY DOMAIN // BESPOKE WORKFLOW TOOLS',
  },
  {
    id: 'startups',
    code: '05',
    label: 'Startups',
    focus: 'Structured MVP Engineering',
    summary:
      'Clean technical scoping and rapid, structured MVP development aligned with core product logic.',
    metricLabel: 'PRIMARY DOMAIN // MULTI-TENANT SAAS FOUNDATIONS',
  },
];

const solutions = [
  ['SOL.01', 'Workflow Digitization', 'Move away from paper logs and scattered spreadsheets.'],
  ['SOL.02', 'Business Process Automation', 'Reduce repetitive manual data entry and handoffs.'],
  ['SOL.03', 'Data Management & Reporting', 'Clearer visibility into orders, stock, and operations.'],
  ['SOL.04', 'Inventory & Operational Management', 'Track movement and status without guesswork.'],
  ['SOL.05', 'Business System Integration', 'Make existing tools work together cleanly.'],
  ['SOL.06', 'Custom Business Applications', 'Purpose-built tools when generic software falls short.'],
];

const stages = [
  {
    num: '01',
    name: 'Understand',
    desc: 'Listen to your business context, goals, and real constraints before touching code.',
    deliverable: 'Initial Discovery Summary',
  },
  {
    num: '02',
    name: 'Analyze',
    desc: 'Map current workflows, spreadsheets, and operational bottlenecks end to end.',
    deliverable: 'Process & Bottleneck Analysis',
  },
  {
    num: '03',
    name: 'Define',
    desc: 'Establish clear problem boundaries, priorities, and practical scope.',
    deliverable: 'Functional Scope Document',
  },
  {
    num: '04',
    name: 'Architect',
    desc: 'Design the database structure, system integrations, and technical foundation.',
    deliverable: 'System Architecture Plan',
  },
  {
    num: '05',
    name: 'Design',
    desc: 'Create clean, usable interfaces tailored to the people using the system daily.',
    deliverable: 'UI/UX Wireframes & Prototypes',
  },
  {
    num: '06',
    name: 'Develop',
    desc: 'Engineer modular, maintainable software increments with strict type safety.',
    deliverable: 'Working Software Increments',
  },
  {
    num: '07',
    name: 'Validate',
    desc: 'Test real operational scenarios, edge cases, and practical usability.',
    deliverable: 'QA & Validation Sign-off',
  },
  {
    num: '08',
    name: 'Support',
    desc: 'Deploy cleanly, onboard your team, and support ongoing operation.',
    deliverable: 'Live System & Support Plan',
  },
];

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [heroCoordIdx, setHeroCoordIdx] = useState(0);
  const [expandedService, setExpandedService] = useState<string>('SVC.01');
  const [activeIndustry, setActiveIndustry] = useState<string>(industries[0].id);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  useScrollReveal(pageRef);

  const currentIndustry = industries.find((i) => i.id === activeIndustry) ?? industries[0];
  const currentStage = stages[activeStageIndex];

  return (
    <div ref={pageRef}>
      <SeoHead
        title="LaunchLink | Business Understanding. Technology Engineering."
        description="LaunchLink helps manufacturers, distributors, SMEs, and startups understand operational bottlenecks and build custom software, B2B SaaS, and digital systems."
        path="/"
      />

      {/* 1. MONUMENTAL FULL-VIEWPORT HERO (Carbon Obsidian) */}
      <section
        data-theme="dark"
        className="relative overflow-x-clip bg-dark-primary text-[#F2F0EA]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-film-grain"
        />

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8">
          {/* Top Coordinate Baseline */}
          <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <p className="text-[#9A9891]">
              <span className="text-[#2938E8] font-semibold">00</span> // LAUNCHLINK — SYSTEMS ENGINEERING
            </p>
            <p className="hidden sm:block text-[#5E5D58]">
              BUSINESS UNDERSTANDING · TECHNOLOGY ENGINEERING
            </p>
          </div>

          {/* Primary 11-Column WebGL Caustics Headline */}
          <div className="my-auto py-12 lg:py-16">
            <WebGLHeroHeading
              lines={HERO_HEADLINE_LINES}
              className="max-w-6xl font-display text-[2.45rem] font-bold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA] sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem]"
            />
          </div>

          {/* Bottom Architectural Datum Plinth */}
          <div className="grid grid-cols-1 border-t border-white/15 lg:grid-cols-12">
            <div className="py-6 lg:col-span-4 lg:border-r lg:border-white/15 lg:py-8 lg:pr-8">
              <p className="max-w-[42ch] text-sm leading-relaxed text-[#9A9891]">
                LaunchLink helps manufacturers, distributors, SMEs, and startups understand operational bottlenecks and build custom software, B2B SaaS, and digital systems that actually fit how they work.
              </p>
            </div>

            <div className="flex flex-wrap xl:flex-nowrap items-center gap-3 border-t border-white/10 py-6 lg:col-span-5 lg:border-t-0 lg:border-r lg:border-white/15 lg:px-8 lg:py-8">
              <Button to="/contact" variant="inverse" arrow className="whitespace-nowrap">
                Start a Conversation
              </Button>
              <Button to="/approach" variant="secondary-dark" arrow className="whitespace-nowrap">
                Explore Our Approach
              </Button>
            </div>

            <div className="border-t border-white/10 py-6 lg:col-span-3 lg:border-t-0 lg:py-8 lg:pl-8 flex flex-col justify-center">
              <div className="space-y-2.5">
                {HERO_COORDINATES.map((coord, idx) => {
                  const isActive = heroCoordIdx === idx;
                  return (
                    <button
                      key={coord.num}
                      type="button"
                      onMouseEnter={() => setHeroCoordIdx(idx)}
                      onFocus={() => setHeroCoordIdx(idx)}
                      onClick={() => setHeroCoordIdx(idx)}
                      className="flex w-full items-center justify-between gap-2 text-left font-mono text-xs transition-colors"
                    >
                      <span className="flex items-center gap-2.5 whitespace-nowrap">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 transition-colors ${
                            isActive ? 'bg-[#2938E8]' : 'bg-white/20'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isActive ? 'text-[#F2F0EA]' : 'text-[#5E5D58]'}>
                          {coord.num} / {coord.label}
                        </span>
                      </span>
                      <span
                        className={`text-[11px] whitespace-nowrap ${
                          isActive ? 'text-[#9A9891]' : 'text-[#5E5D58]'
                        }`}
                      >
                        {coord.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE OPERATIONAL REALITY — Full-Bleed Swiss Ledger Table (Warm Paper) */}
      <Section theme="light">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28" data-reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">01</span> // THE OPERATIONAL REALITY
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl lg:leading-[1.08]">
              Why Growing Businesses Hit a Wall
            </h2>
            <div data-rule-draw className="my-6 h-px w-full bg-black/15" />
            <p className="text-sm leading-relaxed text-[#575652] md:text-base">
              Growth exposes hidden friction: teams spend more energy reconciling disconnected tools than moving the business forward.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
              04 DOCUMENTED SYSTEMIC BOTTLENECKS
            </p>
          </div>

          <div
            className="lg:col-span-8 divide-y divide-black/15 border-y border-black/15 group/ledger"
            data-reveal-group
          >
            {operationalProblems.map((item) => (
              <div
                key={item.code}
                data-reveal-item
                className="group/row relative flex flex-col gap-3 py-7 sm:flex-row sm:items-baseline sm:gap-8 px-3 sm:px-5 transition-all duration-300 lg:group-hover/ledger:opacity-45 hover:!opacity-100 hover:bg-black/[0.025]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-[#2938E8] transition-transform duration-300 group-hover/row:scale-y-100"
                />
                <div className="flex items-baseline gap-5 sm:w-52 shrink-0">
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#111110] group-hover/row:text-[#2938E8] transition-colors">
                    {item.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
                    {item.tag}
                  </span>
                </div>
                <div className="transition-transform duration-300 group-hover/row:translate-x-1.5">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111110]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#575652]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. ENGINEERING PHILOSOPHY — Full-Bleed 3-Column Zero-Gap Monolith Grid (Obsidian) */}
      <Section theme="dark">
        <div className="max-w-3xl" data-reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]">
            <span className="text-[#2938E8]">02</span> // ENGINEERING PHILOSOPHY
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl lg:leading-[1.08]">
            Technology Should Follow Business Logic—Not the Other Way Around.
          </h2>
        </div>

        <div
          className="mt-12 grid grid-cols-1 border-y border-white/15 divide-y divide-white/15 lg:grid-cols-3 lg:divide-y-0 lg:divide-x group/pillars"
          data-reveal-group
        >
          {[
            {
              num: '01',
              eyebrow: 'DIAGNOSE',
              title: 'Diagnose Operational Reality',
              desc: 'We map how your business actually moves information, materials, and decisions before proposing software.',
            },
            {
              num: '02',
              eyebrow: 'ARCHITECT',
              title: 'Architect Practical Systems',
              desc: 'We design clean, maintainable databases and workflows tailored to your team’s real capacity.',
            },
            {
              num: '03',
              eyebrow: 'DELIVER',
              title: 'Deliver Working Software',
              desc: 'We build, test, and deploy focused applications that reduce friction and improve visibility.',
            },
          ].map((item) => (
            <div
              key={item.num}
              data-reveal-item
              className="group/pillar relative flex flex-col justify-between p-8 lg:p-10 transition-opacity duration-300 lg:group-hover/pillars:opacity-40 hover:!opacity-100"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#2938E8] transition-transform duration-300 group-hover/pillar:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]">
                  {item.num} // {item.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-5xl font-light leading-none tracking-tighter text-white/15 transition-colors duration-300 group-hover/pillar:text-[#2938E8]"
                >
                  {item.num}
                </span>
              </div>

              <div className="mt-14">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F2F0EA]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9A9891]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. WHAT WE ENGINEER — Interactive Architectural Spec Matrix (Warm Stone Secondary) */}
      <Section theme="light" secondary>
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">03</span> // CAPABILITIES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl">
              What We Engineer
            </h2>
            <p className="mt-3 text-sm text-[#575652] md:text-base">
              Focused engineering and business analysis capabilities built for operational reliability.
            </p>
          </div>
          <Button to="/services" variant="secondary-light" arrow>
            View All Services
          </Button>
        </div>

        <div
          className="mt-12 divide-y divide-black/15 border-y border-black/15"
          data-reveal-group
        >
          {services.map((svc) => {
            const isOpen = expandedService === svc.code;
            return (
              <div
                key={svc.code}
                data-reveal-item
                className={`transition-colors duration-200 ${
                  isOpen ? 'bg-light-primary' : 'hover:bg-[#E2DFD7]/65'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedService(isOpen ? '' : svc.code)}
                  className="grid w-full grid-cols-1 items-center gap-4 px-4 py-6 text-left lg:grid-cols-12 lg:gap-6"
                >
                  <span className="font-mono text-xs font-medium tracking-wider text-[#575652] lg:col-span-2">
                    <span className={isOpen ? 'text-[#2938E8]' : ''}>{svc.code}</span>
                  </span>
                  <span className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111110] lg:col-span-5 md:text-2xl">
                    {svc.title}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#575652] lg:col-span-4">
                    {svc.deliverables.join(' / ')}
                  </span>
                  <span className="flex justify-end lg:col-span-1 text-[#111110]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid grid-cols-1 gap-6 border-t border-black/10 px-4 py-6 lg:grid-cols-12">
                    <div className="hidden lg:block lg:col-span-2" />
                    <div className="lg:col-span-6">
                      <p className="text-sm leading-relaxed text-[#111110] md:text-base">
                        {svc.summary}
                      </p>
                    </div>
                    <div className="lg:col-span-4 lg:border-l lg:border-black/10 lg:pl-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#575652]">
                        ENGINEERING SCOPE
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#575652]">
                        {svc.scope}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* 5. SECTOR REALITY — Interactive Hairline Directory + Specimen Sheet (Obsidian) */}
      <Section theme="dark">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5" data-reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]">
              <span className="text-[#2938E8]">04</span> // SECTOR REALITY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl">
              Built for Real-World Sectors
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9A9891]">
              Select a sector to inspect how our systems engineering applies to its everyday workflows.
            </p>

            <div
              className="mt-8 divide-y divide-white/15 border-y border-white/15"
              role="tablist"
              aria-label="Target sectors"
            >
              {industries.map((ind) => {
                const isSelected = activeIndustry === ind.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndustry(ind.id)}
                    className={`relative flex w-full items-center justify-between px-3 py-4 text-left transition-colors min-h-[52px] ${
                      isSelected ? 'bg-white/[0.04] text-[#F2F0EA]' : 'text-[#9A9891] hover:text-[#F2F0EA]'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[2px] bg-[#2938E8]"
                      />
                    )}
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? 'text-[#2938E8] font-semibold' : 'text-[#5E5D58]'
                        }`}
                      >
                        {ind.code}
                      </span>
                      <span className="font-display text-base font-medium">{ind.label}</span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#5E5D58]">
                      {isSelected ? 'ACTIVE' : 'SPEC'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <div className="rounded-[2px] border border-white/15 bg-dark-card p-8 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]">
                    SECTOR // {currentIndustry.code}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F0EA] md:text-3xl">
                    {currentIndustry.label}
                  </h3>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#5E5D58]">
                  {currentIndustry.focus}
                </span>
              </div>

              <div className="py-8">
                <p className="text-base leading-relaxed text-[#9A9891] md:text-lg">
                  {currentIndustry.summary}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5D58]">
                  {currentIndustry.metricLabel}
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs text-[#5E5D58]">
                  Tailored operational scope
                </span>
                <Button
                  to="/industries"
                  variant="inverse"
                  arrow
                  className="whitespace-nowrap shrink-0"
                >
                  Explore Industries
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. SYSTEM SOLUTIONS — Zero-Gap 2-Column Swiss Hairline Grid (Warm Paper) */}
      <Section theme="light">
        <div className="max-w-2xl" data-reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
            <span className="text-[#2938E8]">05</span> // SYSTEM SOLUTIONS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl">
            Practical Solutions for Everyday Bottlenecks
          </h2>
        </div>

        <div
          className="mt-12 grid grid-cols-1 border-t border-l border-black/15 md:grid-cols-2 group/sols"
          data-reveal-group
        >
          {solutions.map(([idx, title, desc]) => (
            <div
              key={idx}
              data-reveal-item
              className="group/cell relative border-r border-b border-black/15 bg-light-primary p-7 md:p-9 transition-all duration-200 hover:bg-light-secondary lg:group-hover/sols:opacity-50 hover:!opacity-100"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium tracking-wider text-[#575652] group-hover/cell:text-[#2938E8] transition-colors">
                  {idx}
                </span>
                <span
                  className="h-1.5 w-1.5 bg-black/15 group-hover/cell:bg-[#2938E8] transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-[#111110]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575652]">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. PRODUCT PORTFOLIO — Locked WebGLRevealCardGrid (Obsidian Secondary) */}
      <Section id="products-showcase" theme="dark" secondary>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10" data-reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]">
              <span className="text-[#2938E8]">06</span> // PRODUCT PORTFOLIO
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl">
              Products &amp; Directions
            </h2>
            <p className="mt-3 text-sm text-[#9A9891] md:text-base">
              Alongside client engineering, we are building our own focused software products.
            </p>
          </div>
          <Button to="/products" variant="secondary-dark" arrow>
            View Product Portfolio
          </Button>
        </div>

        <WebGLRevealCardGrid theme="dark" items={launchLinkProducts} />
      </Section>

      {/* 8. METHODOLOGY — Interactive 8-Stage Hairline Strip (Warm Paper) */}
      <Section theme="light">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">07</span> // METHODOLOGY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl">
              A Disciplined 8-Stage Engineering Process
            </h2>
          </div>
          <Button to="/approach" variant="secondary-light" arrow>
            See How We Work
          </Button>
        </div>

        <div className="mt-10" data-reveal>
          <div className="grid grid-cols-2 border-t border-l border-black/15 sm:grid-cols-4 lg:grid-cols-8">
            {stages.map((stage, idx) => {
              const isSelected = activeStageIndex === idx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  className={`relative border-r border-b border-black/15 p-4 text-left transition-colors min-h-[78px] ${
                    isSelected
                      ? 'bg-[#111110] text-[#F2F0EA]'
                      : 'bg-light-primary text-[#111110] hover:bg-light-secondary'
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#2938E8]"
                    />
                  )}
                  <span
                    className={`font-mono text-xs block ${
                      isSelected ? 'text-[#9A9891]' : 'text-[#575652]'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <span className="mt-1.5 block font-display text-sm font-semibold">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-6 border-x border-b border-black/15 bg-light-secondary p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#575652]">
                <span className="text-[#2938E8]">STAGE {currentStage.num}</span> //{' '}
                {currentStage.name.toUpperCase()}
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#111110]">
                {currentStage.desc}
              </p>
            </div>
            <div className="shrink-0 border-t border-black/15 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#575652]">
                KEY DELIVERABLE
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-[#111110]">
                {currentStage.deliverable}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. TRANSPARENCY STANDARD — Editorial Split & Hairline Pillars (Warm Stone Secondary) */}
      <Section theme="light" secondary>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">08</span> // TRANSPARENCY STANDARD
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl">
              Honest Engineering. No Inflated Claims.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-[#575652] md:text-lg">
              LaunchLink is an early-stage technology company. We do not publish fabricated client logos or invented metrics. Instead, we earn trust through clear thinking, structured engineering, and transparent communication from the first conversation.
            </p>
            <div className="mt-10 grid grid-cols-1 border-t border-black/15 pt-8 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
                  01 / CLARITY
                </p>
                <p className="mt-2 font-display text-base font-semibold text-[#111110]">
                  Clear Thinking
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#575652]">
                  We map operational reality before quoting or writing code.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
                  02 / BOUNDARIES
                </p>
                <p className="mt-2 font-display text-base font-semibold text-[#111110]">
                  Structured Scope
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#575652]">
                  Defined stages and honest boundaries from day one.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
                  03 / OWNERSHIP
                </p>
                <p className="mt-2 font-display text-base font-semibold text-[#111110]">
                  Direct Accountability
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#575652]">
                  Real engineering dialogue with zero hype.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 10. INITIATE ENGAGEMENT — Monumental Closing Typographic Frame (Obsidian) */}
      <Section theme="dark">
        <div
          data-reveal
          className="border-y border-white/15 py-12 md:py-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]">
              <span className="text-[#2938E8]">09</span> // START A CONVERSATION
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.035em] text-[#F2F0EA] sm:text-5xl lg:leading-[1.06]">
              Have an Operational Challenge Worth Solving Properly?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9A9891]">
              Whether you are an established business looking to streamline operations or a founder scoping a new product, let&apos;s start with a practical conversation.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button to="/contact" variant="inverse" arrow>
              Start a Conversation
            </Button>
            <Button to="/services" variant="secondary-dark" arrow>
              Explore Services
            </Button>
          </div>
        </div>

        {/* Clean static baseline link row for assistive clarity */}
        <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5D58]">
          <span>DIRECT ENGINEERING INTAKE</span>
          <Link to="/contact" className="text-[#9A9891] hover:text-[#F2F0EA] transition-colors">
            OPEN BRIEF →
          </Link>
        </div>
      </Section>
    </div>
  );
}
