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
        <div className="mx-auto max-w-xl rounded-[2px] border border-white/15 bg-dark-card p-10">
          <p className="font-mono text-xs tracking-[0.16em] text-[#9A9891]">
            <span className="text-[#2938E8]">ERR</span> // 404
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F0EA]">
            Page Not Found
          </h1>
          <p className="mt-4 text-[#9A9891]">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="inverse" arrow>
              Return Home
            </Button>
            <Button to="/contact" variant="secondary-dark" arrow>
              Start a Conversation
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
