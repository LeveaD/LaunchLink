import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Projects & Work | Prototypes & Technical Demos"
        description="Explore LaunchLink's internal products, working prototypes, and technical demonstrations."
        path="/projects"
      />

      <PageHero
        index="07"
        eyebrow="PROJECTS & WORK"
        title="Work, Prototypes & Technical Demonstrations."
        description="As an early-stage technology company, we believe in complete transparency. We do not publish fabricated client case studies."
      />

      <Section theme="light">
        <div
          data-reveal
          className="max-w-4xl rounded-[2px] border border-black/15 bg-light-primary"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/15 bg-light-secondary px-6 py-4 md:px-8">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#111110]">
              PORTFOLIO POLICY // VERIFIED WORK ONLY
            </span>
            <StatusBadge status="in-development" />
          </div>
          <div className="p-6 md:p-8">
            <h2
              data-split-reveal
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111110]"
            >
              Building Our Verified Portfolio
            </h2>
            <p className="mt-3 leading-relaxed text-[#575652]">
              Our public portfolio is actively being developed as we complete verified engagements and advance our internal products. Verified client case studies will be added only with explicit client permission and documented outcomes.
            </p>
            <div data-svg-draw className="mt-6 border-t border-black/10 pt-5" aria-hidden="true">
              <svg viewBox="0 0 640 36" fill="none" className="h-9 w-full max-w-md">
                <line x1="12" y1="18" x2="628" y2="18" stroke="#2938E8" strokeWidth="1.5" />
                <rect x="8" y="14" width="8" height="8" fill="#F4F3EF" stroke="#111110" strokeWidth="1.5" />
                <rect x="316" y="14" width="8" height="8" fill="#F4F3EF" stroke="#111110" strokeWidth="1.5" />
                <rect x="624" y="14" width="8" height="8" fill="#2938E8" stroke="#2938E8" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <span className="font-mono text-xs text-[#575652]">
                Internal products: LaunchLink Main &amp; TradeFlow
              </span>
              <Button to="/products" variant="secondary-light" arrow>
                View Product Portfolio
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
