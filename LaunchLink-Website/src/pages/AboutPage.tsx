import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About LaunchLink | Business & Technology Engineering"
        description="Learn how LaunchLink bridges business understanding and software engineering to solve real operational challenges."
        path="/about"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">ABOUT LAUNCHLINK</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Engineering Built on Business Understanding.
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          LaunchLink is an early-stage technology company focused on translating real-world business challenges into practical software, systems, and digital solutions.
        </p>
      </Section>

      <Section theme="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold">Bridging Operations and Software</h2>
            <p className="mt-4 text-slate-600">
              Many businesses know they have operational bottlenecks—disconnected spreadsheets, manual order tracking, or rigid software—but struggle to find a technology partner who takes the time to understand how their business actually works. LaunchLink exists to close that gap.
            </p>
          </div>
          <div className="space-y-6">
            <Card theme="light">
              <h3 className="font-display text-lg font-semibold">Mission</h3>
              <p className="mt-2 text-sm text-slate-600">
                To help businesses and founders solve operational and product challenges through clear analysis and practical software engineering.
              </p>
            </Card>
            <Card theme="light">
              <h3 className="font-display text-lg font-semibold">Vision</h3>
              <p className="mt-2 text-sm text-slate-600">
                To build a trusted technology company known for operational clarity, disciplined engineering, and purposeful B2B software products.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <Section theme="dark" secondary>
        <h2 className="font-display text-3xl font-semibold">Three Business Pillars</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            ['Business Technology', 'Custom software, web applications, and system integrations for everyday operations.'],
            ['Business & Industrial Solutions', 'Practical digital systems for manufacturing, distribution, wholesale, and SMEs.'],
            ['Startup & Product Development', 'Scoping, architecture, and MVP engineering for new digital products.'],
          ].map(([title, desc]) => (
            <Card key={title} theme="dark">
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section theme="light">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-semibold">Where We Are Today</h2>
          <p className="mt-4 text-slate-600">
            We are an emerging technology company based in Tamil Nadu, India. We are actively developing internal B2B products (LaunchLink Main and TradeFlow) while partnering with businesses on custom software and operational engineering. We earn credibility through honest scope and reliable execution—never through exaggerated claims.
          </p>
          <div className="mt-6">
            <Button to="/contact">Start a Conversation →</Button>
          </div>
        </div>
      </Section>
    </>
  );
}

