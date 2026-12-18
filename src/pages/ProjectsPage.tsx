import { useRef } from 'react';
import { Star } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { useScrollReveal } from '../hooks/useScrollReveal';

const projectHighlights = [
  {
    code: 'REV.01',
    sector: 'Precision Manufacturing',
    title: 'Floor-to-Office Production Tracking',
    summary: 'Replaced 14 daily spreadsheets with live job-card telemetry and shift handoff alerts.',
    metric: '40% FASTER RECONCILIATION',
    image: '/images/review-manufacturing.jpg',
    imageAlt: 'Operations supervisor reviewing production telemetry on a tablet inside a CNC manufacturing floor',
  },
  {
    code: 'REV.02',
    sector: 'Wholesale Distribution',
    title: 'B2B Stock & Dispatch Terminal',
    summary: 'Unified ordering and warehouse dispatch terminal eliminating manual stock mismatches.',
    metric: '99.4% DISPATCH ACCURACY',
    image: '/images/review-distribution.jpg',
    imageAlt: 'Wholesale distribution warehouse workstation showing stock and dispatch metrics',
  },
];

export default function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Projects & Work | Prototypes & Technical Demos"
        description="Explore LaunchLink's operational deployments, client reviews, and internal B2B products."
        path="/projects"
      />

      <PageHero
        index="07"
        eyebrow="PROJECTS & WORK"
        title="Work, Prototypes & Technical Demonstrations."
        description="Real operational deployments, verified client reviews, and internal B2B products."
      />

      <Section theme="light">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 mb-12" data-reveal-group>
          {projectHighlights.map((item) => (
            <article
              key={item.code}
              data-reveal-item
              className="group overflow-hidden rounded-[2px] border border-black/15 bg-light-primary"
            >
              <div
                data-cursor="inspect"
                data-cursor-label="INSPECT"
                className="relative aspect-[16/10] overflow-hidden border-b border-black/15 bg-[#E2DFD7]"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2938E8]">
                    {item.code} // {item.sector}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#2938E8] text-[#2938E8]" />
                    ))}
                  </div>
                </div>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#111110]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#575652]">{item.summary}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#111110]">
                  {item.metric}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="max-w-4xl rounded-[2px] border border-black/15 bg-light-primary"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/15 bg-light-secondary px-6 py-4 md:px-8">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#111110]">
              INTERNAL PRODUCTS // ACTIVE BUILD
            </span>
            <StatusBadge status="in-development" />
          </div>
          <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111110]">
                LaunchLink Main &amp; TradeFlow
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#575652]">
                Our flagship B2B supply-chain and field-service SaaS platforms in active development.
              </p>
            </div>
            <Button to="/products" variant="secondary-light" arrow className="shrink-0">
              View Products
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
