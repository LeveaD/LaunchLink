import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | LaunchLink"
        description="The requested page could not be found."
        path="/404"
      />
      <Section theme="dark" className="text-center py-28">
        <p className="font-mono text-sm text-brand-cyan">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Page Not Found</h1>
        <p className="mt-4 text-slate-300">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button to="/">Return Home</Button>
          <Button to="/contact" variant="secondary-dark">Start a Conversation</Button>
        </div>
      </Section>
    </>
  );
}

