import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/seo/SeoHead';
import { WebGLRevealCardGrid } from '../components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../config/productsData';

export default function ProductsPage() {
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
    <>
      <SeoHead
        title="Products | LaunchLink Main & TradeFlow"
        description="Explore LaunchLink's B2B software products in development—LaunchLink Main and TradeFlow—plus future directions."
        path="/products"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">PRODUCTS</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Our Product Portfolio & Direction.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          Alongside custom engineering for businesses, LaunchLink is building focused B2B software products. We communicate our product statuses transparently.
        </p>
      </Section>

      <Section theme="light">
        <h2 className="font-display text-2xl font-semibold">Active Development</h2>
        <div className="mt-6">
          <WebGLRevealCardGrid
            theme="light"
            items={activeProducts}
            columnsClassName="grid-cols-1 gap-6 lg:grid-cols-2"
          />
        </div>
      </Section>

      <Section theme="dark" secondary>
        <h2 className="font-display text-2xl font-semibold">Future Directions</h2>
        <p className="mt-2 text-sm text-slate-400">
          Planned future software directions. Early concepts—not currently available products.
        </p>
        <div className="mt-6">
          <WebGLRevealCardGrid
            theme="dark"
            items={futureDirections}
            columnsClassName="grid-cols-1 gap-6 md:grid-cols-2"
          />
        </div>
      </Section>
    </>
  );
}
