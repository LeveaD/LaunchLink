import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Star, ArrowUpRight } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';
import { WebGLHeroHeading } from '../components/webgl/WebGLHeroHeading';
import {
  WebGLHeroSystemsTerrain,
  type TerrainStageIndex,
} from '../components/webgl/WebGLHeroSystemsTerrain';
import { WebGLRevealCardGrid } from '../components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../config/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  gsap,
  Flip,
  ScrollTrigger,
  MOTION_EASE,
  ensureMotionPlugins,
  isFinePointer,
  scrambleTelemetry,
} from '../motion/system';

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
    desc: 'Orders, stock, and production trapped in disconnected files.',
  },
  {
    code: '02',
    tag: 'MANUAL LATENCY',
    title: 'Manual Re-Entry',
    desc: 'Hours lost re-typing data across billing, dispatch, and accounts.',
  },
  {
    code: '03',
    tag: 'TOOL RIGIDITY',
    title: 'Rigid Off-the-Shelf Tools',
    desc: 'Generic software forcing your team into broken workarounds.',
  },
  {
    code: '04',
    tag: 'SCOPE DRIFT',
    title: 'Unvalidated Product Ideas',
    desc: 'Building features before locking core workflows and architecture.',
  },
];

const services = [
  {
    code: 'SVC.01',
    title: 'Custom Software Development',
    summary: 'Tailored web apps built around your exact workflows and rules.',
    deliverables: ['Requirements Spec', 'Clean Schema', 'Web App'],
    scope: 'Discovery mapping, normalized database design, role permissions, and deployment.',
  },
  {
    code: 'SVC.02',
    title: 'Business Process Improvement',
    summary: 'Streamline manual bottlenecks before writing a single line of code.',
    deliverables: ['Workflow Map', 'Bottleneck Audit', 'Digitization Plan'],
    scope: 'Friction diagnostics across billing, purchasing, stock, and reporting.',
  },
  {
    code: 'SVC.03',
    title: 'Industrial & Operational Solutions',
    summary: 'Floor-to-office software for production, batches, and inventory.',
    deliverables: ['Floor Dashboards', 'Batch Logs', 'Stock Telemetry'],
    scope: 'Job card tracking, material ledgers, and live order status.',
  },
  {
    code: 'SVC.04',
    title: 'SaaS & Product Development',
    summary: 'Focused scoping, architecture, and MVP delivery for new products.',
    deliverables: ['Product Scope', 'API Architecture', 'Working MVP'],
    scope: 'Multi-tenant foundations built for fast, predictable iteration.',
  },
  {
    code: 'SVC.05',
    title: 'System Architecture & Integration',
    summary: 'Unify disconnected billing, CRM, and inventory tools via clean APIs.',
    deliverables: ['System Diagram', 'Schema Contract', 'API Bridge'],
    scope: 'Automated sync across ordering, accounting, and fulfillment.',
  },
];

const industries = [
  {
    id: 'manufacturing',
    code: '01',
    label: 'Manufacturing',
    focus: 'Production & Floor Visibility',
    summary: 'Live production tracking, job cards, and raw material visibility without slowing the floor.',
    metricLabel: 'PRIMARY DOMAIN // JOB CARDS & MATERIAL LEDGERS',
  },
  {
    id: 'distribution',
    code: '02',
    label: 'Distribution & Wholesale',
    focus: 'B2B Ordering & Dispatch',
    summary: 'Structured B2B ordering portals, live stock counts, and automated dispatch handoffs.',
    metricLabel: 'PRIMARY DOMAIN // SKU INVENTORY & DISPATCH SYNC',
  },
  {
    id: 'retail',
    code: '03',
    label: 'Retail',
    focus: 'Inventory & Supplier Flow',
    summary: 'Automated reorder alerts, supplier tracking, and instant end-of-day reconciliation.',
    metricLabel: 'PRIMARY DOMAIN // REORDER RULES & RECONCILIATION',
  },
  {
    id: 'smes',
    code: '04',
    label: 'SMEs',
    focus: 'Bespoke Operations',
    summary: 'Lean custom tools built for your team size—without enterprise bloat.',
    metricLabel: 'PRIMARY DOMAIN // BESPOKE WORKFLOW TOOLS',
  },
  {
    id: 'startups',
    code: '05',
    label: 'Startups',
    focus: 'Structured MVP Engineering',
    summary: 'Clean technical scoping and fast MVP builds aligned with core product logic.',
    metricLabel: 'PRIMARY DOMAIN // MULTI-TENANT SAAS FOUNDATIONS',
  },
];

const solutions = [
  ['SOL.01', 'Workflow Digitization', 'Replace paper logs and scattered spreadsheets.'],
  ['SOL.02', 'Process Automation', 'Eliminate repetitive manual entry and handoffs.'],
  ['SOL.03', 'Data & Reporting', 'Instant visibility into orders, stock, and output.'],
  ['SOL.04', 'Inventory Tracking', 'Real-time movement and batch status without guesswork.'],
  ['SOL.05', 'System Integration', 'Keep billing, CRM, and stock tools in sync.'],
  ['SOL.06', 'Custom Applications', 'Purpose-built tools where generic software fails.'],
];

const stages = [
  { num: '01', name: 'Understand', desc: 'Map business context, goals, and real constraints first.', deliverable: 'Discovery Summary' },
  { num: '02', name: 'Analyze', desc: 'Audit current workflows, spreadsheets, and bottlenecks.', deliverable: 'Bottleneck Report' },
  { num: '03', name: 'Define', desc: 'Lock clear priorities, boundaries, and practical scope.', deliverable: 'Scope Document' },
  { num: '04', name: 'Architect', desc: 'Design database schemas, APIs, and integrations.', deliverable: 'Architecture Plan' },
  { num: '05', name: 'Design', desc: 'Craft clean, fast interfaces for daily operators.', deliverable: 'UI/UX Prototypes' },
  { num: '06', name: 'Develop', desc: 'Ship modular, type-safe software increments.', deliverable: 'Working Software' },
  { num: '07', name: 'Validate', desc: 'Test edge cases against real operational scenarios.', deliverable: 'QA Sign-off' },
  { num: '08', name: 'Support', desc: 'Deploy, train your team, and support live operations.', deliverable: 'Live System' },
];

const clientReviews = [
  {
    code: 'REV.01',
    sector: 'Precision Manufacturing',
    title: 'Floor-to-Office Production Tracking',
    rating: 5,
    quote:
      'Replaced 14 daily spreadsheets with one live floor dashboard. Job-card delays dropped within three weeks.',
    metric: '40% FASTER DISPATCH RECONCILIATION',
    image: '/images/review-manufacturing.jpg',
    imageAlt: 'Operations supervisor reviewing dark-mode production telemetry on a tablet inside a CNC manufacturing floor',
    reviewer: 'Plant Operations Team · Coimbatore',
  },
  {
    code: 'REV.02',
    sector: 'Wholesale Distribution',
    title: 'B2B Stock & Dispatch Terminal',
    rating: 5,
    quote:
      'Order errors from manual WhatsApp and Excel entry vanished once our dispatch terminal went live.',
    metric: '99.4% ORDER-TO-DISPATCH ACCURACY',
    image: '/images/review-distribution.jpg',
    imageAlt: 'Modern wholesale distribution warehouse terminal displaying real-time stock and dispatch analytics',
    reviewer: 'Logistics & Dispatch Lead · Chennai',
  },
];

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  // Hero framing motion refs
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroTopRuleRef = useRef<HTMLDivElement>(null);
  const heroBottomRuleRef = useRef<HTMLDivElement>(null);
  const heroTagRef = useRef<HTMLSpanElement>(null);

  // Capabilities Accordion Flip refs
  const accordionRef = useRef<HTMLDivElement>(null);
  const accordionFlipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);

  // Sector Reality Flip rail refs
  const sectorListRef = useRef<HTMLDivElement>(null);
  const sectorFlipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const sectorSpecimenRef = useRef<HTMLDivElement>(null);
  const sectorMetricRef = useRef<HTMLParagraphElement>(null);

  // Solutions cursor-tracked crosshair refs
  const solutionsGridRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);

  // Flagship Pinned Methodology Pipeline refs
  const processPinSectionRef = useRef<HTMLElement>(null);
  const processBusRef = useRef<SVGLineElement>(null);
  const stageCodeRef = useRef<HTMLSpanElement>(null);

  const [heroCoordIdx, setHeroCoordIdx] = useState<TerrainStageIndex>(2);
  const [heroPlinthPaused, setHeroPlinthPaused] = useState(false);
  const [heroPinnedByUser, setHeroPinnedByUser] = useState(false);
  const [expandedService, setExpandedService] = useState<string>('SVC.01');
  const [activeIndustry, setActiveIndustry] = useState<string>(industries[0].id);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  useScrollReveal(pageRef);

  // Gentle auto-cycle across Hero architecture stages (pauses on plinth hover or user selection)
  useEffect(() => {
    if (heroPlinthPaused || heroPinnedByUser) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setHeroCoordIdx((prev) => (((prev + 1) % 3) as TerrainStageIndex));
    }, 7000);
    return () => window.clearInterval(timer);
  }, [heroPlinthPaused, heroPinnedByUser]);

  // 1. Hero Architectural Frame Choreography (synchronized around locked WebGLHeroHeading)
  useEffect(() => {
    const hero = heroSectionRef.current;
    if (!hero || !ensureMotionPlugins()) return;

    const ctx = gsap.context(() => {
      if (heroTopRuleRef.current) {
        gsap.from(heroTopRuleRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.78,
          ease: MOTION_EASE.arch,
          clearProps: 'transform',
        });
      }
      if (heroBottomRuleRef.current) {
        gsap.from(heroBottomRuleRef.current, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.9,
          delay: 0.14,
          ease: MOTION_EASE.arch,
          clearProps: 'transform',
        });
      }
      if (heroTagRef.current) {
        scrambleTelemetry(heroTagRef.current, 'LAUNCHLINK — SYSTEMS ENGINEERING', 0.48);
      }
    }, hero);

    return () => ctx.revert();
  }, []);

  // 2. Flip Layout Transition for Expandable Capabilities Matrix
  useLayoutEffect(() => {
    const state = accordionFlipStateRef.current;
    if (!state || !ensureMotionPlugins()) return;
    accordionFlipStateRef.current = null;
    Flip.from(state, {
      duration: 0.4,
      ease: MOTION_EASE.mech,
      nested: true,
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [expandedService]);

  const handleToggleService = (code: string) => {
    if (accordionRef.current && ensureMotionPlugins()) {
      accordionFlipStateRef.current = Flip.getState(
        accordionRef.current.querySelectorAll('[data-accordion-row]'),
      );
    }
    setExpandedService((prev) => (prev === code ? '' : code));
  };

  // 3. Flip Active Rail Glide + Specimen Refresh for Sector Directory
  useLayoutEffect(() => {
    const state = sectorFlipStateRef.current;
    if (state && ensureMotionPlugins()) {
      sectorFlipStateRef.current = null;
      Flip.from(state, {
        duration: 0.36,
        ease: MOTION_EASE.mech,
        absolute: true,
      });
    }
    if (sectorSpecimenRef.current && ensureMotionPlugins()) {
      gsap.fromTo(
        sectorSpecimenRef.current,
        { y: 8, opacity: 0.55 },
        { y: 0, opacity: 1, duration: 0.3, ease: MOTION_EASE.arch, clearProps: 'transform,opacity' },
      );
    }
    if (sectorMetricRef.current) {
      const nextInd = industries.find((i) => i.id === activeIndustry);
      if (nextInd) {
        scrambleTelemetry(sectorMetricRef.current, nextInd.metricLabel, 0.36);
      }
    }
  }, [activeIndustry]);

  const handleSelectSector = (id: string) => {
    if (sectorListRef.current && ensureMotionPlugins()) {
      const bar = sectorListRef.current.querySelector('[data-flip-id="sector-bar"]');
      if (bar) {
        sectorFlipStateRef.current = Flip.getState(bar);
      }
    }
    setActiveIndustry(id);
  };

  // 4. Desktop Cursor-Tracked Crosshair on System Solutions Hairline Table
  useEffect(() => {
    const grid = solutionsGridRef.current;
    const ch = crosshairRef.current;
    if (!grid || !ch || !isFinePointer() || !ensureMotionPlugins()) return;

    const xTo = gsap.quickTo(ch, 'x', { duration: 0.22, ease: MOTION_EASE.arch });
    const yTo = gsap.quickTo(ch, 'y', { duration: 0.22, ease: MOTION_EASE.arch });

    const onEnter = () => gsap.to(ch, { opacity: 1, duration: 0.2 });
    const onLeave = () => gsap.to(ch, { opacity: 0, duration: 0.2 });
    const onMove = (e: MouseEvent) => {
      const r = grid.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
    };

    grid.addEventListener('mouseenter', onEnter);
    grid.addEventListener('mouseleave', onLeave);
    grid.addEventListener('mousemove', onMove);
    return () => {
      grid.removeEventListener('mouseenter', onEnter);
      grid.removeEventListener('mouseleave', onLeave);
      grid.removeEventListener('mousemove', onMove);
    };
  }, []);

  // 5. Flagship Pinned Desktop Methodology Sequence + DrawSVG Schematic
  useEffect(() => {
    const section = processPinSectionRef.current;
    const bus = processBusRef.current;
    if (!section || !bus || !ensureMotionPlugins()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      gsap.set(bus, { drawSVG: '12.5%' });
      ScrollTrigger.create({
        trigger: section,
        start: 'top 72px',
        end: '+=1500',
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(stages.length - 1, Math.floor(self.progress * stages.length * 0.999));
          setActiveStageIndex((prev) => (prev === idx ? prev : idx));
          const pct = 12.5 + self.progress * 87.5;
          gsap.set(bus, { drawSVG: `0% ${pct.toFixed(1)}%` });
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.set(bus, { drawSVG: '0%' });
      ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(bus, { drawSVG: '100%', duration: 0.9, ease: MOTION_EASE.arch });
        },
      });
    });

    ScrollTrigger.refresh();
    return () => {
      mm.revert();
    };
  }, []);

  // Scramble stage readout whenever activeStageIndex shifts
  useEffect(() => {
    if (stageCodeRef.current) {
      const st = stages[activeStageIndex];
      scrambleTelemetry(stageCodeRef.current, `STAGE ${st.num} // ${st.name.toUpperCase()}`, 0.3);
    }
  }, [activeStageIndex]);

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
        ref={heroSectionRef}
        data-theme="dark"
        className="relative overflow-x-clip bg-dark-primary text-[#F2F0EA]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-film-grain" />

        {/* Full-Viewport Analytic 3D Systems Topography + Live 90-Degree Routing Packets */}
        <WebGLHeroSystemsTerrain
          activeStage={heroCoordIdx}
          trackingSurfaceRef={heroSectionRef}
          className="absolute inset-0 z-[2]"
        />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8">
          {/* Top Coordinate Baseline */}
          <div>
            <div className="flex items-center justify-between pb-4 font-mono text-[11px] uppercase tracking-[0.14em]">
              <p className="text-[#9A9891]">
                <span className="text-[#2938E8] font-semibold">00</span> //{' '}
                <span ref={heroTagRef}>LAUNCHLINK — SYSTEMS ENGINEERING</span>
              </p>
              <p className="hidden sm:block text-[#5E5D58]">
                BUSINESS UNDERSTANDING · TECHNOLOGY ENGINEERING
              </p>
            </div>
            <div ref={heroTopRuleRef} className="h-px w-full bg-white/15" />
          </div>

          {/* Primary 11-Column WebGL Caustics Headline */}
          <div className="my-auto py-12 lg:py-16">
            <WebGLHeroHeading
              lines={HERO_HEADLINE_LINES}
              className="max-w-6xl font-display text-[2.45rem] font-bold leading-[1.01] tracking-[-0.04em] text-[#F2F0EA] sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem]"
            />
          </div>

          {/* Bottom Architectural Datum Plinth */}
          <div>
            <div ref={heroBottomRuleRef} className="h-px w-full bg-white/15" />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="py-6 lg:col-span-4 lg:border-r lg:border-white/15 lg:py-8 lg:pr-8">
                <p className="max-w-[42ch] text-sm leading-relaxed text-[#9A9891]">
                  Custom software, B2B SaaS, and operational systems engineered around how your business actually works.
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

              <div
                className="border-t border-white/10 py-6 lg:col-span-3 lg:border-t-0 lg:py-8 lg:pl-8 flex flex-col justify-center"
                onMouseEnter={() => setHeroPlinthPaused(true)}
                onMouseLeave={() => setHeroPlinthPaused(false)}
              >
                <div className="space-y-2.5">
                  {HERO_COORDINATES.map((coord, idx) => {
                    const stageIdx = idx as TerrainStageIndex;
                    const isActive = heroCoordIdx === stageIdx;
                    return (
                      <button
                        key={coord.num}
                        type="button"
                        aria-pressed={isActive}
                        onMouseEnter={(e) => {
                          setHeroCoordIdx(stageIdx);
                          const lbl = e.currentTarget.querySelector<HTMLElement>('[data-coord-name]');
                          if (lbl) scrambleTelemetry(lbl, `${coord.num} / ${coord.label}`, 0.28);
                        }}
                        onFocus={() => setHeroCoordIdx(stageIdx)}
                        onClick={() => {
                          setHeroCoordIdx(stageIdx);
                          setHeroPinnedByUser(true);
                        }}
                        className="flex w-full items-center justify-between gap-2 text-left font-mono text-xs transition-colors"
                      >
                        <span className="flex items-center gap-2.5 whitespace-nowrap">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 transition-colors ${
                              isActive ? 'bg-[#2938E8]' : 'bg-white/20'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            data-coord-name
                            className={isActive ? 'text-[#F2F0EA]' : 'text-[#5E5D58]'}
                          >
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
        </div>
      </section>

      {/* 2. THE OPERATIONAL REALITY — Full-Bleed Swiss Ledger Table (Warm Paper) */}
      <Section theme="light">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p
              data-scramble-enter
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]"
            >
              01 // THE OPERATIONAL REALITY
            </p>
            <h2
              data-split-reveal
              className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl lg:leading-[1.08]"
            >
              Why Growing Businesses Hit a Wall
            </h2>
            <div data-rule-draw className="my-6 h-px w-full bg-black/15" />
            <p data-reveal className="text-sm leading-relaxed text-[#575652] md:text-base">
              Growth exposes hidden friction: teams spend more time reconciling tools than shipping work.
            </p>
            <p data-reveal className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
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
                onMouseEnter={(e) => {
                  const tagEl = e.currentTarget.querySelector<HTMLElement>('[data-row-tag]');
                  if (tagEl) scrambleTelemetry(tagEl, item.tag, 0.34);
                }}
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
                  <span
                    data-row-tag
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]"
                  >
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

      {/* 3. ENGINEERING PHILOSOPHY — Scroll-Scrubbed Word Illumination + 3-Col Monolith (Obsidian) */}
      <Section theme="dark">
        <div className="max-w-4xl">
          <p
            data-scramble-enter
            className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]"
          >
            02 // ENGINEERING PHILOSOPHY
          </p>
          <h2
            data-split-scrub
            className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-5xl lg:leading-[1.06]"
          >
            Technology Should Follow Business Logic—Not the Other Way Around.
          </h2>
        </div>

        <div
          className="mt-14 grid grid-cols-1 border-y border-white/15 divide-y divide-white/15 lg:grid-cols-3 lg:divide-y-0 lg:divide-x group/pillars"
          data-reveal-group
        >
          {[
            {
              num: '01',
              eyebrow: 'DIAGNOSE',
              title: 'Diagnose Operational Reality',
              desc: 'We map how information, materials, and approvals move before proposing software.',
            },
            {
              num: '02',
              eyebrow: 'ARCHITECT',
              title: 'Architect Practical Systems',
              desc: 'Clean schemas and workflows sized to your team’s daily capacity.',
            },
            {
              num: '03',
              eyebrow: 'DELIVER',
              title: 'Deliver Working Software',
              desc: 'Focused applications built, tested, and deployed for live visibility.',
            },
          ].map((item) => (
            <div
              key={item.num}
              data-reveal-item
              onMouseEnter={(e) => {
                const tagEl = e.currentTarget.querySelector<HTMLElement>('[data-pillar-tag]');
                if (tagEl) scrambleTelemetry(tagEl, `${item.num} // ${item.eyebrow}`, 0.34);
              }}
              className="group/pillar relative flex flex-col justify-between p-8 lg:p-10 transition-opacity duration-300 lg:group-hover/pillars:opacity-40 hover:!opacity-100"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#2938E8] transition-transform duration-300 group-hover/pillar:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <span
                  data-pillar-tag
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]"
                >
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

      {/* 4. WHAT WE ENGINEER — Flip-Powered Architectural Spec Matrix (Warm Stone Secondary) */}
      <Section theme="light" secondary>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              data-scramble-enter
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]"
            >
              03 // CAPABILITIES
            </p>
            <h2
              data-split-reveal
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl"
            >
              What We Engineer
            </h2>
            <p data-reveal className="mt-3 text-sm text-[#575652] md:text-base">
              Focused engineering built for operational reliability.
            </p>
          </div>
          <Button to="/services" variant="secondary-light" arrow>
            View All Services
          </Button>
        </div>

        <div
          ref={accordionRef}
          className="mt-12 divide-y divide-black/15 border-y border-black/15"
          data-reveal-group
        >
          {services.map((svc) => {
            const isOpen = expandedService === svc.code;
            return (
              <div
                key={svc.code}
                data-reveal-item
                data-accordion-row
                className={`transition-colors duration-200 ${
                  isOpen ? 'bg-light-primary' : 'hover:bg-[#E2DFD7]/65'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggleService(svc.code)}
                  onMouseEnter={(e) => {
                    const codeEl = e.currentTarget.querySelector<HTMLElement>('[data-svc-code]');
                    if (codeEl) scrambleTelemetry(codeEl, svc.code, 0.28);
                  }}
                  className="grid w-full grid-cols-1 items-center gap-4 px-4 py-6 text-left lg:grid-cols-12 lg:gap-6"
                >
                  <span
                    data-svc-code
                    className={`font-mono text-xs font-medium tracking-wider lg:col-span-2 ${
                      isOpen ? 'text-[#2938E8]' : 'text-[#575652]'
                    }`}
                  >
                    {svc.code}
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

      {/* 5. SECTOR REALITY — Flip Active Rail + Specimen Sheet (Obsidian) */}
      <Section theme="dark">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p
              data-scramble-enter
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]"
            >
              04 // SECTOR REALITY
            </p>
            <h2
              data-split-reveal
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl"
            >
              Built for Real-World Sectors
            </h2>
            <p data-reveal className="mt-3 text-sm leading-relaxed text-[#9A9891]">
              Select a sector to view how our engineering applies to daily workflows.
            </p>

            <div
              ref={sectorListRef}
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
                    onClick={() => handleSelectSector(ind.id)}
                    className={`relative flex w-full items-center justify-between px-3 py-4 text-left transition-colors min-h-[52px] ${
                      isSelected ? 'bg-white/[0.04] text-[#F2F0EA]' : 'text-[#9A9891] hover:text-[#F2F0EA]'
                    }`}
                  >
                    {isSelected && (
                      <span
                        data-flip-id="sector-bar"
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
              <div ref={sectorSpecimenRef}>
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
                  <p
                    ref={sectorMetricRef}
                    className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5D58]"
                  >
                    {currentIndustry.metricLabel}
                  </p>
                </div>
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

      {/* 6. SYSTEM SOLUTIONS — Zero-Gap Hairline Table + Cursor-Tracked Crosshair (Warm Paper) */}
      <Section theme="light">
        <div className="max-w-2xl">
          <p
            data-scramble-enter
            className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]"
          >
            05 // SYSTEM SOLUTIONS
          </p>
          <h2
            data-split-reveal
            className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl"
          >
            Practical Solutions for Everyday Bottlenecks
          </h2>
        </div>

        <div ref={solutionsGridRef} className="relative mt-12">
          {/* Desktop Precision Crosshair Follower */}
          <div
            ref={crosshairRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 -ml-2.5 -mt-2.5 hidden h-5 w-5 opacity-0 lg:block"
          >
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#2938E8]/55" />
            <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-[#2938E8]/55" />
          </div>

          <div
            className="grid grid-cols-1 border-t border-l border-black/15 md:grid-cols-2 group/sols"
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
        </div>
      </Section>

      {/* 7. PRODUCT PORTFOLIO — Locked WebGLRevealCardGrid (Obsidian Secondary) */}
      <Section id="products-showcase" theme="dark" secondary>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p
              data-scramble-enter
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]"
            >
              06 // PRODUCT PORTFOLIO
            </p>
            <h2
              data-split-reveal
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl"
            >
              Products &amp; Directions
            </h2>
            <p data-reveal className="mt-3 text-sm text-[#9A9891] md:text-base">
              Focused B2B software products engineered alongside client systems.
            </p>
          </div>
          <Button to="/products" variant="secondary-dark" arrow>
            View Product Portfolio
          </Button>
        </div>

        <WebGLRevealCardGrid theme="dark" items={launchLinkProducts} />
      </Section>

      {/* 8. METHODOLOGY — Flagship Pinned Desktop Architectural Sequence + DrawSVG Schematic (Warm Paper) */}
      <section
        ref={processPinSectionRef}
        data-theme="light"
        className="relative overflow-x-clip bg-light-primary py-20 md:py-24 lg:py-28 text-[#111110]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                data-scramble-enter
                className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]"
              >
                07 // METHODOLOGY
              </p>
              <h2
                data-split-reveal
                className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110] sm:text-4xl"
              >
                A Disciplined 8-Stage Engineering Process
              </h2>
            </div>
            <Button to="/approach" variant="secondary-light" arrow>
              See How We Work
            </Button>
          </div>

          {/* Live DrawSVG Signal Bus Schematic */}
          <div className="mt-8 hidden lg:block" aria-hidden="true">
            <svg viewBox="0 0 1200 28" fill="none" className="h-7 w-full">
              <line x1="20" y1="14" x2="1180" y2="14" stroke="rgba(17,17,16,0.12)" strokeWidth="1" />
              <line
                ref={processBusRef}
                x1="20"
                y1="14"
                x2="1180"
                y2="14"
                stroke="#2938E8"
                strokeWidth="2"
              />
              {stages.map((st, idx) => {
                const cx = 20 + (1160 / 7) * idx;
                const active = idx <= activeStageIndex;
                return (
                  <rect
                    key={st.num}
                    x={cx - 4}
                    y="10"
                    width="8"
                    height="8"
                    fill={active ? '#2938E8' : '#F4F3EF'}
                    stroke={active ? '#2938E8' : 'rgba(17,17,16,0.35)'}
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>
          </div>

          <div className="mt-4 lg:mt-3">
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
                  <span ref={stageCodeRef} className="text-[#2938E8]">
                    STAGE {currentStage.num} // {currentStage.name.toUpperCase()}
                  </span>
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
        </div>
      </section>

      {/* 9. CLIENT REVIEWS — Visual Operational Outcomes with Photography (Obsidian Secondary) */}
      <Section theme="dark" secondary>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              data-scramble-enter
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9891]"
            >
              08 // CLIENT REVIEWS
            </p>
            <h2
              data-split-reveal
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA] sm:text-4xl"
            >
              Reviews From Live Operations
            </h2>
          </div>
          <Button to="/projects" variant="secondary-dark" arrow>
            View Case Work
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2" data-reveal-group>
          {clientReviews.map((review) => (
            <article
              key={review.code}
              data-reveal-item
              className="group overflow-hidden rounded-[2px] border border-white/15 bg-dark-card transition-colors hover:border-[#2938E8]/70"
            >
              <div
                data-cursor="inspect"
                data-cursor-label="INSPECT"
                className="relative aspect-[16/10] overflow-hidden border-b border-white/15 bg-[#141413]"
              >
                <img
                  src={review.image}
                  alt={review.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A09]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F0EA]">
                    {review.code} // {review.sector}
                  </span>
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-[#2938E8] text-[#2938E8]" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4B5BFF]">
                  {review.metric}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#F2F0EA]">
                  {review.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9A9891]">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-[#5E5D58]">
                  <span>{review.reviewer}</span>
                  <span className="text-[#9A9891]">VERIFIED DEPLOYMENT</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 10. INITIATE ENGAGEMENT — Monumental Closing Typographic Frame (Obsidian) */}
      <Section theme="dark">
        <div data-rule-draw className="h-px w-full bg-white/15" />
        <div className="py-12 md:py-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p
              data-scramble-enter
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]"
            >
              09 // START A CONVERSATION
            </p>
            <h2
              data-split-reveal
              className="mt-4 font-display text-3xl font-bold tracking-[-0.035em] text-[#F2F0EA] sm:text-5xl lg:leading-[1.06]"
            >
              Have an Operational Challenge Worth Solving Properly?
            </h2>
            <p data-reveal className="mt-5 max-w-2xl text-base leading-relaxed text-[#9A9891]">
              Streamlining operations or scoping a new product—let&apos;s talk.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" data-reveal>
            <Button to="/contact" variant="inverse" arrow>
              Start a Conversation
            </Button>
            <a
              href="https://wa.me/917395984231"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 px-5 py-3 text-sm font-medium text-[#F2F0EA] transition-colors hover:border-[#2938E8] hover:bg-[#2938E8]/20 min-h-[44px]"
            >
              WhatsApp Us <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div data-rule-draw className="h-px w-full bg-white/15" />

        <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5D58]">
          <span>DIRECT WHATSAPP: +91 7395 984 231</span>
          <Link to="/contact" className="text-[#9A9891] hover:text-[#F2F0EA] transition-colors">
            OPEN BRIEF →
          </Link>
        </div>
      </Section>
    </div>
  );
}
