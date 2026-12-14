import { useRef } from 'react';
import { Section } from '../components/ui/Section';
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
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">01</span> //{' '}
              <span data-scramble-enter>PURPOSE</span>
            </p>
            <h2
              data-split-reveal
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#111110]"
            >
              Bridging Operations and Software
            </h2>
            <p data-split-scrub className="mt-4 text-base leading-relaxed text-[#111110]">
              Many businesses know they have operational bottlenecks—disconnected spreadsheets, manual order tracking, or rigid software—but struggle to find a technology partner who takes the time to understand how their business actually works. LaunchLink exists to close that gap.
            </p>
          </div>
          <div className="lg:col-span-6 divide-y divide-black/15 border-y border-black/15" data-reveal-group>
            <div data-reveal-item className="border-l-2 border-l-[#111110] pl-6 py-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#575652]">
                MISSION
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-[#111110]">Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575652]">
                To help businesses and founders solve operational and product challenges through clear analysis and practical software engineering.
              </p>
            </div>
            <div data-reveal-item className="border-l-2 border-l-[#2938E8] pl-6 py-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2938E8]">
                VISION
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-[#111110]">Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575652]">
                To build a trusted technology company known for operational clarity, disciplined engineering, and purposeful B2B software products.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section theme="dark" secondary>
        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]">
            <span className="text-[#2938E8]">02</span> // CORE FOCUS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F0EA]">
            Three Business Pillars
          </h2>
        </div>
        <div
          className="mt-10 grid grid-cols-1 border-y border-white/15 divide-y divide-white/15 md:grid-cols-3 md:divide-y-0 md:divide-x group/aboutpillars"
          data-reveal-group
        >
          {[
            ['01', 'Business Technology', 'Custom software, web applications, and system integrations for everyday operations.'],
            ['02', 'Business & Industrial Solutions', 'Practical digital systems for manufacturing, distribution, wholesale, and SMEs.'],
            ['03', 'Startup & Product Development', 'Scoping, architecture, and MVP engineering for new digital products.'],
          ].map(([num, title, desc]) => (
            <div
              key={title}
              data-reveal-item
              className="p-8 transition-opacity duration-300 md:group-hover/aboutpillars:opacity-45 hover:!opacity-100"
            >
              <span className="font-mono text-xs text-[#9A9891]">{num} // PILLAR</span>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#F2F0EA]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9A9891]">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section theme="light">
        <div
          data-reveal
          className="flex flex-col justify-between gap-8 rounded-[2px] border border-black/15 bg-light-secondary p-8 md:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">03</span> // CURRENT STAGE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#111110]">
              Where We Are Today
            </h2>
            <p className="mt-3 leading-relaxed text-[#575652]">
              We are an emerging technology company based in Tamil Nadu, India. We are actively developing internal B2B products (LaunchLink Main and TradeFlow) while partnering with businesses on custom software and operational engineering. We earn credibility through honest scope and reliable execution—never through exaggerated claims.
            </p>
          </div>
          <div className="shrink-0">
            <Button to="/contact" variant="primary" arrow>
              Start a Conversation
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
