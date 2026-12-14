import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

export default function ProjectsPage() {
  return (
    <>
      <SeoHead
        title="Projects & Work | Prototypes & Technical Demos"
        description="Explore LaunchLink's internal products, working prototypes, and technical demonstrations."
        path="/projects"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">PROJECTS & WORK</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Work, Prototypes & Technical Demonstrations.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          As an early-stage technology company, we believe in complete transparency. We do not publish fabricated client case studies.
        </p>
      </Section>

      <Section theme="light">
        <Card theme="light" className="max-w-3xl">
          <h2 className="font-display text-2xl font-semibold">Building Our Verified Portfolio</h2>
          <p className="mt-3 text-slate-600">
            Our public portfolio is actively being developed as we complete verified engagements and advance our internal products. Verified client case studies will be added only with explicit client permission and documented outcomes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatusBadge status="in-development" />
            <span className="text-sm text-slate-600">Internal products: LaunchLink Main &amp; TradeFlow</span>
          </div>
          <div className="mt-6">
            <Button to="/products" variant="secondary-light">View Product Portfolio →</Button>
          </div>
        </Card>
      </Section>
    </>
  );
}

