import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Cpu, Workflow, Factory, Package, Store, Building2, Rocket } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';
import { WebGLHeroHeading } from '../components/webgl/WebGLHeroHeading';
import { WebGLRevealCardGrid } from '../components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../config/productsData';
import { siteConfig } from '../config/siteConfig';

const industries = [
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    icon: Factory,
    summary: 'Lightweight production tracking, inventory movement logs, and floor-to-office visibility without disrupting operations.',
  },
  {
    id: 'distribution',
    label: 'Distribution & Wholesale',
    icon: Package,
    summary: 'Structured B2B ordering portals, live stock visibility, and automated order-to-dispatch handoffs.',
  },
  {
    id: 'retail',
    label: 'Retail',
    icon: Store,
    summary: 'Unified stock alerts, supplier order tracking, and simplified daily reconciliation.',
  },
  {
    id: 'smes',
    label: 'SMEs',
    icon: Building2,
    summary: 'Focused custom applications built around your exact team size—replacing scattered spreadsheets.',
  },
  {
    id: 'startups',
    label: 'Startups',
    icon: Rocket,
    summary: 'Disciplined MVP scoping, clean B2B SaaS architecture, and rapid iterative engineering.',
  },
];

export default function HomePage() {
  const [activeIndustry, setActiveIndustry] = useState(industries[0].id);

  const currentIndustry = industries.find((i) => i.id === activeIndustry) ?? industries[0];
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
    <>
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

      {/* 1. Hero */}
      <Section theme="dark" className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-brand-cyan">
              BUSINESS UNDERSTANDING. TECHNOLOGY ENGINEERING.
            </p>
            <WebGLHeroHeading
              lines={['Practical Software & Systems Engineered for Real Business Operations.']}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[60px] lg:leading-[1.08]"
            />
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="mt-6 max-w-2xl text-lg text-slate-300">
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
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-dark-card/80 p-6">
              <svg viewBox="0 0 360 240" className="w-full h-auto" role="img" aria-label="Business Operations to System Architecture to Working Software">
                <rect x="20" y="30" width="140" height="54" rx="8" fill="#1E293B" stroke="#4F46E5" strokeWidth="1.5" />
                <text x="90" y="62" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="Inter">Business Operations</text>

                <rect x="110" y="102" width="140" height="54" rx="8" fill="#1E293B" stroke="#06B6D4" strokeWidth="1.5" />
                <text x="180" y="134" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="Inter">System Architecture</text>

                <rect x="200" y="174" width="140" height="54" rx="8" fill="#1E293B" stroke="#4F46E5" strokeWidth="1.5" />
                <text x="270" y="206" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="Inter">Working Software</text>

                <path d="M90 84 L90 129 L110 129" stroke="#06B6D4" strokeWidth="1.5" fill="none" />
                <path d="M180 156 L180 201 L200 201" stroke="#4F46E5" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Business Problems */}
      <Section theme="light">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-primary">THE OPERATIONAL REALITY</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Why Growing Businesses Hit a Wall
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Spreadsheet Overload', desc: 'Critical inventory, order, and production data trapped in disconnected files.' },
            { title: 'Manual Re-Entry', desc: 'Teams wasting hours copying numbers between billing, dispatch, and accounting.' },
            { title: 'Rigid Off-the-Shelf Tools', desc: 'Generic software that forces your business to change how it operates.' },
            { title: 'Unvalidated Product Ideas', desc: 'Startups building features before confirming the core architecture and workflow.' },
          ].map((item) => (
            <Card key={item.title} theme="light">
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 3. Business Improvement Storytelling */}
      <Section theme="dark" secondary>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Technology Should Follow Business Logic—Not the Other Way Around.
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { step: '01', title: 'Diagnose Operational Reality', desc: 'We map how your business actually moves information, materials, and decisions before proposing software.' },
            { step: '02', title: 'Architect Practical Systems', desc: 'We design clean, maintainable databases and workflows tailored to your team’s real capacity.' },
            { step: '03', title: 'Deliver Working Software', desc: 'We build, test, and deploy focused applications that reduce friction and improve visibility.' },
          ].map((s) => (
            <Card key={s.step} theme="dark">
              <span className="font-mono text-xs text-brand-cyan">{s.step} /</span>
              <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{s.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. Services Overview */}
      <Section theme="light" secondary>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">What We Engineer</h2>
            <p className="mt-2 text-slate-600">Focused engineering and business analysis capabilities.</p>
          </div>
          <Button to="/services" variant="secondary-light">View All Services →</Button>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Cpu, title: 'Custom Software Development', desc: 'Tailored applications built for your exact operational workflows.' },
            { icon: Workflow, title: 'Business Process Improvement', desc: 'Mapping and simplifying manual processes before digitizing them.' },
            { icon: Factory, title: 'Industrial & Operational Solutions', desc: 'Practical software for manufacturing, inventory, and floor-to-office visibility.' },
            { icon: Rocket, title: 'SaaS & Product Development', desc: 'Scoping, architecture, and MVP engineering for startups and new digital products.' },
            { icon: Layers, title: 'System Architecture & Integration', desc: 'Connecting disconnected tools into a reliable, unified workflow.' },
          ].map((svc) => (
            <Card key={svc.title} theme="light">
              <svc.icon className="h-6 w-6 text-brand-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold">{svc.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{svc.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 5. Industries Overview */}
      <Section theme="light">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Built for Real-World Sectors</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {industries.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => setActiveIndustry(ind.id)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
                activeIndustry === ind.id
                  ? 'bg-brand-primary text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {ind.label}
            </button>
          ))}
        </div>
        <Card theme="light" className="mt-6">
          <div className="flex items-start gap-4">
            <currentIndustry.icon className="h-7 w-7 text-brand-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-xl font-semibold">{currentIndustry.label}</h3>
              <p className="mt-2 text-slate-600">{currentIndustry.summary}</p>
              <div className="mt-4">
                <Button to="/industries" variant="secondary-light">Explore Industries →</Button>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      {/* 6. Solutions Overview */}
      <Section theme="dark">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Practical Solutions for Everyday Bottlenecks</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['01', 'Workflow Digitization', 'Move away from paper logs and scattered spreadsheets.'],
            ['02', 'Business Process Automation', 'Reduce repetitive manual data entry and handoffs.'],
            ['03', 'Data Management & Reporting', 'Clearer visibility into orders, stock, and operations.'],
            ['04', 'Inventory & Operational Management', 'Track movement and status without guesswork.'],
            ['05', 'Business System Integration', 'Make existing tools work together cleanly.'],
            ['06', 'Custom Business Applications', 'Purpose-built tools when generic software falls short.'],
          ].map(([idx, title, desc]) => (
            <Card key={idx} theme="dark">
              <span className="font-mono text-xs text-brand-cyan">{idx}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. Product Portfolio */}
      <Section id="products-showcase" theme="dark" secondary>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Products & Directions</h2>
            <p className="mt-2 text-slate-300">Alongside client engineering, we are building our own focused software products.</p>
          </div>
          <Button to="/products" variant="secondary-dark">View Product Portfolio →</Button>
        </div>
        <div className="mt-8">
          <WebGLRevealCardGrid
            theme="dark"
            items={showcaseProducts}
            columnsClassName="grid-cols-1 gap-6 md:grid-cols-2"
          />
        </div>
      </Section>

      {/* 8. Our Approach Preview */}
      <Section theme="light">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">A Disciplined 8-Stage Engineering Process</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {['Understand', 'Analyze', 'Define', 'Architect', 'Design', 'Develop', 'Validate', 'Support'].map((stage, i) => (
            <div key={stage} className="rounded-lg border border-slate-200 p-4 text-center">
              <span className="font-mono text-xs text-brand-primary">0{i + 1}</span>
              <p className="mt-1 font-display text-sm font-semibold">{stage}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Button to="/approach" variant="secondary-light">See How We Work →</Button>
        </div>
      </Section>

      {/* 9. Credibility & Transparency */}
      <Section theme="light" secondary>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold">Honest Engineering. No Inflated Claims.</h2>
          <p className="mt-4 text-slate-600">
            LaunchLink is an early-stage technology company. We do not publish fabricated client logos or invented metrics. Instead, we earn trust through clear thinking, structured engineering, and transparent communication from the first conversation.
          </p>
        </div>
      </Section>

      {/* 10. Final CTA */}
      <Section theme="dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Have an Operational Challenge Worth Solving Properly?
          </h2>
          <p className="mt-4 text-slate-300">
            Whether you are an established business looking to streamline operations or a founder scoping a new product, let&apos;s start with a practical conversation.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="primary">
              Start a Conversation <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

