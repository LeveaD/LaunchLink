import { useRef, useState } from 'react';
import {
  ArrowRight,
  Layers,
  Cpu,
  Workflow,
  Factory,
  Package,
  Store,
  Building2,
  Rocket,
  ChevronRight,
} from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { HeroTopologyPanel } from '../components/ui/HeroTopologyPanel';
import { SeoHead } from '../components/seo/SeoHead';
import { WebGLHeroHeading } from '../components/webgl/WebGLHeroHeading';
import { WebGLRevealCardGrid } from '../components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../config/productsData';
import { siteConfig } from '../config/siteConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';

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

const engineeringPillars = [
  {
    step: '01',
    label: 'DIAGNOSE',
    title: 'Diagnose Operational Reality',
    desc: 'We map how your business actually moves information, materials, and decisions before proposing software.',
  },
  {
    step: '02',
    label: 'ARCHITECT',
    title: 'Architect Practical Systems',
    desc: 'We design clean, maintainable databases and workflows tailored to your team’s real capacity.',
  },
  {
    step: '03',
    label: 'DELIVER',
    title: 'Deliver Working Software',
    desc: 'We build, test, and deploy focused applications that reduce friction and improve visibility.',
  },
];

const industries = [
  {
    id: 'manufacturing',
    code: '01',
    label: 'Manufacturing',
    focus: 'Production & Floor Visibility',
    icon: Factory,
    summary:
      'Lightweight production tracking, inventory movement logs, and floor-to-office visibility without disrupting operations.',
  },
  {
    id: 'distribution',
    code: '02',
    label: 'Distribution & Wholesale',
    focus: 'B2B Ordering & Dispatch',
    icon: Package,
    summary:
      'Structured B2B ordering portals, live stock visibility, and automated order-to-dispatch handoffs.',
  },
  {
    id: 'retail',
    code: '03',
    label: 'Retail',
    focus: 'Stock & Supplier Coordination',
    icon: Store,
    summary:
      'Unified stock alerts, supplier order tracking, and simplified daily reconciliation.',
  },
  {
    id: 'smes',
    code: '04',
    label: 'SMEs',
    focus: 'Spreadsheet Replacement',
    icon: Building2,
    summary:
      'Focused custom applications built around your exact team size—replacing scattered spreadsheets.',
  },
  {
    id: 'startups',
    code: '05',
    label: 'Startups',
    focus: 'SaaS Scoping & MVP Build',
    icon: Rocket,
    summary:
      'Disciplined MVP scoping, clean B2B SaaS architecture, and rapid iterative engineering.',
  },
];

const processStages = [
  {
    num: '01',
    name: 'Understand',
    desc: 'Listen to your business context, goals, and real constraints before touching code.',
    deliverable: 'Initial Discovery Summary',
  },
  {
    num: '02',
    name: 'Analyze',
    desc: 'Map current workflows, spreadsheets, and operational bottlenecks end-to-end.',
    deliverable: 'Process & Bottleneck Analysis',
  },
  {
    num: '03',
    name: 'Define',
    desc: 'Establish crisp problem boundaries, priorities, and practical release scope.',
    deliverable: 'Functional Scope Document',
  },
  {
    num: '04',
    name: 'Architect',
    desc: 'Design clean database schemas, system integrations, and technical foundations.',
    deliverable: 'System Architecture Plan',
  },
  {
    num: '05',
    name: 'Design',
    desc: 'Craft focused, high-legibility interfaces built for the people operating them daily.',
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
    desc: 'Verify workflows against real operational scenarios, edge cases, and usability.',
    deliverable: 'QA & Validation Sign-off',
  },
  {
    num: '08',
    name: 'Support',
    desc: 'Deploy cleanly, onboard your team, and provide structured ongoing support.',
    deliverable: 'Live System & Support Plan',
  },
];

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeIndustry, setActiveIndustry] = useState(industries[0].id);
  const [activeStage, setActiveStage] = useState(0);

  useScrollReveal(pageRef);

  const currentIndustry = industries.find((i) => i.id === activeIndustry) ?? industries[0];
  const currentStage = processStages[activeStage] ?? processStages[0];

  const showcaseProducts = launchLinkProducts.map((p) => ({
    id: p.id,
    index: p.index,
    category: p.category,
    name: p.name,
    status: p.status,
    summary: p.summary,
    availabilityNote: p.availabilityNote,
    ctaLabel: p.ctaLabel,
    ctaTo: p.ctaTo,
  }));

  return (
    <div ref={pageRef}>
      <SeoHead
        title="LaunchLink | Business Understanding. Technology Engineering."
        description="Practical custom software, B2B SaaS, and operational systems engineered for manufacturers, distributors, SMEs, and startups."
        path="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteConfig.companyName,
          url: siteConfig.siteUrl,
          description: siteConfig.tagline,
        }}
      />

      {/* 1. Hero — Caustics WebGL Typography + Interactive System Topology Console */}
      <Section
        theme="dark"
        blueprint
        className="bg-hero-atmosphere border-b border-white/10 pt-14 pb-20 lg:pt-24 lg:pb-28"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-brand-cyan">
                BUSINESS UNDERSTANDING. TECHNOLOGY ENGINEERING.
              </p>
            </div>

            <WebGLHeroHeading
              lines={['Practical Software & Systems Engineered for Real Business Operations.']}
              className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-slate-50 sm:text-5xl lg:text-[60px] lg:leading-[1.06]"
            />

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              LaunchLink helps manufacturers, distributors, SMEs, and startups understand operational bottlenecks and build custom software, B2B SaaS, and digital systems that actually fit how they work.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact" variant="primary">
                Start a Conversation <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/approach" variant="secondary-dark">
                Explore Our Approach
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-xl">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">FOCUS</p>
                <p className="mt-1 text-sm font-medium text-slate-200">Custom Systems</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">DELIVERY</p>
                <p className="mt-1 text-sm font-medium text-slate-200">8-Stage Process</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">STANDARD</p>
                <p className="mt-1 text-sm font-medium text-slate-200">Zero Fluff Scope</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroTopologyPanel />
          </div>
        </div>
      </Section>

      {/* 2. Business Problems — Asymmetric Sticky Framing + Hairline Diagnostic Ledger */}
      <Section theme="light">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              01 // THE OPERATIONAL REALITY
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Why Growing Businesses Hit a Wall
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Growth exposes hidden friction: teams spend more energy reconciling disconnected tools than moving the business forward.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
              4 COMMON SYSTEMIC BOTTLENECKS
            </div>
          </div>

          <div
            className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200"
            data-reveal-group
          >
            {operationalProblems.map((item) => (
              <div
                key={item.code}
                data-reveal-item
                className="group flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:gap-8 transition-colors hover:bg-slate-50/70 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
              >
                <div className="flex items-center gap-3 sm:w-44 shrink-0 pt-0.5">
                  <span className="font-mono text-xs font-semibold text-brand-primary">
                    {item.code}
                  </span>
                  <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] tracking-wider text-slate-500 group-hover:border-brand-primary/30 group-hover:text-brand-primary transition-colors">
                    {item.tag}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Business Improvement Storytelling — Monumental 3-Stage Architectural Progression */}
      <Section theme="dark" secondary blueprint>
        <div className="max-w-4xl" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand-cyan">
            02 // ENGINEERING PHILOSOPHY
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Technology Should Follow Business Logic—Not the Other Way Around.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3" data-reveal-group>
          {engineeringPillars.map((s) => (
            <div
              key={s.step}
              data-reveal-item
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-dark-card/85 p-7 transition-all duration-200 hover:border-brand-cyan/40"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand-cyan/60 via-brand-primary/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium tracking-wider text-brand-cyan">
                  {s.step} // {s.label}
                </span>
                <span className="font-display text-3xl font-bold text-white/[0.08] select-none group-hover:text-brand-cyan/20 transition-colors">
                  {s.step}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. Services Overview — Asymmetric 12-Col Bento Matrix (Zero Orphan Gap) */}
      <Section theme="light">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal>
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              03 // CAPABILITIES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              What We Engineer
            </h2>
            <p className="mt-2 text-slate-600">
              Focused engineering and business analysis capabilities built for operational reliability.
            </p>
          </div>
          <Button to="/services" variant="secondary-light">
            View All Services →
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12" data-reveal-group>
          <Card
            theme="light"
            className="md:col-span-7 overflow-hidden bg-slate-50/70"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-80"
            />
            <div className="relative flex h-full flex-col justify-between" data-reveal-item>
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/10 text-brand-primary">
                    <Cpu className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    SVC // 01
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">
                  Custom Software Development
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
                  Tailored applications built for your exact operational workflows—replacing fragile spreadsheets and workarounds with dependable systems.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Requirements Spec', 'Clean Schema', 'Web App'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          <Card theme="light" className="md:col-span-5">
            <div data-reveal-item className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/10 text-brand-primary">
                    <Workflow className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    SVC // 02
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-slate-900">
                  Business Process Improvement
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Mapping and simplifying manual processes before digitizing them—removing duplicate entry and slow handoffs first.
                </p>
              </div>
            </div>
          </Card>

          <Card theme="light" className="md:col-span-4">
            <div data-reveal-item>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/10 text-brand-primary">
                  <Factory className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  SVC // 03
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                Industrial & Operational Solutions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Practical software for manufacturing, inventory, and floor-to-office visibility.
              </p>
            </div>
          </Card>

          <Card theme="light" className="md:col-span-4">
            <div data-reveal-item>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/10 text-brand-primary">
                  <Rocket className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  SVC // 04
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                SaaS & Product Development
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Scoping, architecture, and MVP engineering for startups and new digital products.
              </p>
            </div>
          </Card>

          <Card theme="light" className="md:col-span-4">
            <div data-reveal-item>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/10 text-brand-primary">
                  <Layers className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  SVC // 05
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                System Architecture & Integration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Connecting disconnected tools into a reliable, unified workflow.
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* 5. Industries Overview — Interactive Sector Index + Obsidian Specimen Panel */}
      <Section theme="light" secondary>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              04 // SECTOR REALITY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Built for Real-World Sectors
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Select a sector to inspect how our systems engineering applies to its everyday workflows.
            </p>

            <div className="mt-6 space-y-1.5" role="tablist" aria-label="Target sectors">
              {industries.map((ind) => {
                const isSelected = activeIndustry === ind.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndustry(ind.id)}
                    className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all min-h-[48px] ${
                      isSelected
                        ? 'border-brand-primary bg-white text-slate-900 shadow-sm'
                        : 'border-transparent bg-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? 'text-brand-primary font-semibold' : 'text-slate-400'
                        }`}
                      >
                        {ind.code}
                      </span>
                      <span className="font-display text-sm font-semibold">{ind.label}</span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected ? 'text-brand-primary translate-x-0.5' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-dark-card p-8 md:p-10 text-slate-50 shadow-[0_24px_60px_-20px_rgba(10,15,28,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan">
                    <currentIndustry.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-cyan">
                      SECTOR // {currentIndustry.code}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {currentIndustry.label}
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                  {currentIndustry.focus}
                </span>
              </div>

              <p className="relative mt-6 text-base leading-relaxed text-slate-300">
                {currentIndustry.summary}
              </p>

              <div className="relative mt-8 flex flex-col items-start gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs text-slate-400">
                  Tailored operational scope
                </span>
                <Button to="/industries" variant="secondary-dark" className="whitespace-nowrap shrink-0">
                  Explore Industries →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. Solutions Overview — Hairline-Divided 2-Col Precision Matrix */}
      <Section theme="dark">
        <div className="max-w-3xl" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand-cyan">
            05 // SYSTEM SOLUTIONS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
            Practical Solutions for Everyday Bottlenecks
          </h2>
        </div>

        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10"
          data-reveal-group
        >
          {[
            ['SOL-01', 'Workflow Digitization', 'Move away from paper logs and scattered spreadsheets.'],
            ['SOL-02', 'Business Process Automation', 'Reduce repetitive manual data entry and handoffs.'],
            ['SOL-03', 'Data Management & Reporting', 'Clearer visibility into orders, stock, and operations.'],
            ['SOL-04', 'Inventory & Operational Management', 'Track movement and status without guesswork.'],
            ['SOL-05', 'Business System Integration', 'Make existing tools work together cleanly.'],
            ['SOL-06', 'Custom Business Applications', 'Purpose-built tools when generic software falls short.'],
          ].map(([idx, title, desc]) => (
            <div
              key={idx}
              data-reveal-item
              className="group bg-dark-primary/95 p-7 md:p-8 transition-colors hover:bg-dark-card/90"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-brand-cyan">{idx}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/15 group-hover:bg-brand-cyan transition-colors" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-50">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. Product Portfolio — Locked WebGLRevealCardGrid Centerpiece */}
      <Section id="products-showcase" theme="dark" secondary blueprint>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand-cyan">
              06 // PRODUCT PORTFOLIO
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Products & Directions
            </h2>
            <p className="mt-2 text-slate-300">
              Alongside client engineering, we are building our own focused software products.
            </p>
          </div>
          <Button to="/products" variant="secondary-dark">
            View Product Portfolio →
          </Button>
        </div>
        <div className="mt-8">
          <WebGLRevealCardGrid
            theme="dark"
            items={showcaseProducts}
            columnsClassName="grid-cols-1 gap-6 md:grid-cols-2"
          />
        </div>
      </Section>

      {/* 8. Our Approach Preview — Interactive 8-Stage Connected Pipeline */}
      <Section theme="light">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              07 // METHODOLOGY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              A Disciplined 8-Stage Engineering Process
            </h2>
          </div>
          <Button to="/approach" variant="secondary-light">
            See How We Work →
          </Button>
        </div>

        <div className="mt-10" data-reveal>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {processStages.map((stage, i) => {
              const isSelected = activeStage === i;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveStage(i)}
                  onMouseEnter={() => setActiveStage(i)}
                  className={`group rounded-xl border p-4 text-left transition-all min-h-[76px] ${
                    isSelected
                      ? 'border-brand-primary bg-brand-primary text-white shadow-[0_10px_28px_-10px_rgba(79,70,229,0.5)]'
                      : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-indigo-200' : 'text-brand-primary'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-semibold">{stage.name}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-brand-primary">
                STAGE {currentStage.num} // {currentStage.name}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{currentStage.desc}</p>
            </div>
            <div className="shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                KEY DELIVERABLE
              </p>
              <p className="mt-0.5 text-xs font-semibold text-slate-900">
                {currentStage.deliverable}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. Credibility & Transparency — Editorial Manifesto Split */}
      <Section theme="light" secondary>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start" data-reveal>
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              08 // TRANSPARENCY STANDARD
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Honest Engineering. No Inflated Claims.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-slate-700">
              LaunchLink is an early-stage technology company. We do not publish fabricated client logos or invented metrics. Instead, we earn trust through clear thinking, structured engineering, and transparent communication from the first conversation.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
              {[
                ['Clear Thinking', 'We map operational reality before quoting or writing code.'],
                ['Structured Scope', 'Defined stages and honest boundaries from day one.'],
                ['Direct Accountability', 'Real engineering dialogue with zero hype.'],
              ].map(([title, desc]) => (
                <div key={title}>
                  <p className="font-display text-sm font-semibold text-slate-900">{title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 10. Final CTA — Atmospheric Obsidian Finale */}
      <Section theme="dark" blueprint className="bg-cta-atmosphere">
        <div
          data-reveal
          className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-dark-card/75 px-6 py-12 text-center shadow-[0_24px_80px_-24px_rgba(79,70,229,0.35)] backdrop-blur-md sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent"
          />
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-cyan">
            09 // START A CONVERSATION
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Have an Operational Challenge Worth Solving Properly?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Whether you are an established business looking to streamline operations or a founder scoping a new product, let&apos;s start with a practical conversation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary">
              Start a Conversation <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/services" variant="secondary-dark">
              Explore Services
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
