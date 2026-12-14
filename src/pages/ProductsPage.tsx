import { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { WebGLRevealCardGrid } from '../components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../config/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProductsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);
  const activeProducts = launchLinkProducts
    .filter((p) => p.status === 'in-development')
    .map((p) => ({
      id: p.id,
      index: p.index,
      category: p.category,
      name: p.name,
      status: p.status,
      summary: p.detailedSummary,
      availabilityNote: p.availabilityNote,
      ctaLabel: p.ctaLabel,
      ctaTo: p.ctaTo,
    }));

  const futureDirections = launchLinkProducts
    .filter((p) => p.status === 'future-direction')
    .map((p) => ({
      id: p.id,
      index: p.index,
      category: p.category,
      name: p.name,
      status: p.status,
      summary: p.detailedSummary,
      ctaLabel: p.ctaLabel,
      ctaTo: p.ctaTo,
    }));

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Products | LaunchLink Main & TradeFlow"
        description="Explore LaunchLink's B2B software products in development—LaunchLink Main and TradeFlow—plus future directions."
        path="/products"
      />

      <PageHero
        index="05"
        eyebrow="PRODUCTS"
        title="Our Product Portfolio & Direction."
        description="Alongside custom engineering for businesses, LaunchLink is building focused B2B software products. We communicate our product statuses transparently."
      />

      <Section theme="light">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
              <span className="text-[#2938E8]">01</span> //{' '}
              <span data-scramble-enter>IN PROGRESS</span>
            </p>
            <h2
              data-split-reveal
              className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#111110] sm:text-3xl"
            >
              Active Development
            </h2>
          </div>
          <span className="font-mono text-xs text-[#575652]">
            Hover or tap any card to inspect details
          </span>
        </div>
        <div className="mt-8">
          <WebGLRevealCardGrid
            theme="light"
            items={activeProducts}
            columnsClassName="grid-cols-1 gap-6 lg:grid-cols-2"
          />
        </div>
      </Section>

      <Section theme="dark" secondary>
        <div className="border-b border-white/15 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]">
            <span className="text-[#2938E8]">02</span> //{' '}
            <span data-scramble-enter>EXPLORATION</span>
          </p>
          <h2
            data-split-reveal
            className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F0EA] sm:text-3xl"
          >
            Future Directions
          </h2>
          <p className="mt-2 text-sm text-[#9A9891]">
            Planned future software directions. Early concepts—not currently available products.
          </p>
        </div>
        <div className="mt-8">
          <WebGLRevealCardGrid
            theme="dark"
            items={futureDirections}
            columnsClassName="grid-cols-1 gap-6 md:grid-cols-2"
          />
        </div>
      </Section>
    </div>
  );
}
