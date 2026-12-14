import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="About LaunchLink | Business & Technology Engineering"
        description="Learn how LaunchLink bridges business understanding and software engineering to solve real operational challenges."
        path="/about"
      />

      <PageHero
        index="01"
        eyebrow="ABOUT LAUNCHLINK"
        title="Engineering Built on Business Understanding."
        description="LaunchLink is an early-stage technology company focused on translating real-world business challenges into practical software, systems, and digital solutions."
      />

      <Section theme="light">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6" data-reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-brand-primary">
              01 // PURPOSE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-slate-900">
              Bridging Operations and Software
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Many businesses know they have operational bottlenecks—disconnected spreadsheets, manual order tracking, or rigid software—but struggle to find a technology partner who takes the time to understand how their business actually works. LaunchLink exists to close that gap.
            </p>
          </div>
          <div className="lg:col-span-6 space-y-5" data-reveal-group>
            <Card theme="light" className="border-l-4 border-l-brand-primary">
              <div data-reveal-item>
                <p className="font-mono text-[11px] uppercase tracking-wider text-brand-primary">
                  MISSION
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold">Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To help businesses and founders solve operational and product challenges through clear analysis and practical software engineering.
                </p>
              </div>
            </Card>
            <Card theme="light" className="border-l-4 border-l-brand-cyan">
              <div data-reveal-item>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600">
                  VISION
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold">Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To build a trusted technology company known for operational clarity, disciplined engineering, and purposeful B2B software products.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section theme="dark" secondary blueprint>
        <div data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand-cyan">
            02 // CORE FOCUS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em]">
            Three Business Pillars
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3" data-reveal-group>
          {[
            ['01', 'Business Technology', 'Custom software, web applications, and system integrations for everyday operations.'],
            ['02', 'Business & Industrial Solutions', 'Practical digital systems for manufacturing, distribution, wholesale, and SMEs.'],
            ['03', 'Startup & Product Development', 'Scoping, architecture, and MVP engineering for new digital products.'],
          ].map(([num, title, desc]) => (
            <Card key={title} theme="dark">
              <div data-reveal-item>
                <span className="font-mono text-xs text-brand-cyan">{num} // PILLAR</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section theme="light">
        <div
          data-reveal
          className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 md:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand-primary">
              03 // CURRENT STAGE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Where We Are Today
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              We are an emerging technology company based in Tamil Nadu, India. We are actively developing internal B2B products (LaunchLink Main and TradeFlow) while partnering with businesses on custom software and operational engineering. We earn credibility through honest scope and reliable execution—never through exaggerated claims.
            </p>
          </div>
          <div className="shrink-0">
            <Button to="/contact">Start a Conversation →</Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
