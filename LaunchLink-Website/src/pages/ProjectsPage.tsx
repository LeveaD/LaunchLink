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
          className="max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.08)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-4 md:px-8">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-brand-primary">
              PORTFOLIO POLICY // VERIFIED WORK ONLY
            </span>
            <StatusBadge status="in-development" />
          </div>
          <div className="p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Building Our Verified Portfolio
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Our public portfolio is actively being developed as we complete verified engagements and advance our internal products. Verified client case studies will be added only with explicit client permission and documented outcomes.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
              <span className="font-mono text-xs text-slate-500">
                Internal products: LaunchLink Main &amp; TradeFlow
              </span>
              <Button to="/products" variant="secondary-light">
                View Product Portfolio →
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
