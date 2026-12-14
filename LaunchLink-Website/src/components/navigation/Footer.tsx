import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function Footer() {
  const { contact, social } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-dark-primary border-t border-white/10 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-45 mask-radial-fade"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 font-display text-xl font-bold text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-dark-card border border-white/15">
                <span className="h-2 w-2 rounded-full bg-brand-cyan" />
              </span>
              {siteConfig.companyName}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {siteConfig.tagline} Practical software, systems, and digital solutions engineered around real operational workflows.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-dark-card/70 px-3.5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <p className="font-mono text-xs text-slate-400">
                {contact.address ? `${contact.address}, ${contact.location}` : contact.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="text-slate-300 transition-colors hover:text-white">About</Link></li>
              <li><Link to="/approach" className="text-slate-300 transition-colors hover:text-white">Our Approach</Link></li>
              <li><Link to="/projects" className="text-slate-300 transition-colors hover:text-white">Projects</Link></li>
              <li><Link to="/insights" className="text-slate-300 transition-colors hover:text-white">Insights</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/services" className="text-slate-300 transition-colors hover:text-white">Services</Link></li>
              <li><Link to="/industries" className="text-slate-300 transition-colors hover:text-white">Industries</Link></li>
              <li><Link to="/solutions" className="text-slate-300 transition-colors hover:text-white">Solutions</Link></li>
              <li><Link to="/products" className="text-slate-300 transition-colors hover:text-white">Products</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-brand-cyan hover:text-white font-medium transition-colors"
                >
                  Start a Conversation →
                </Link>
              </li>
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                    {contact.email}
                  </a>
                </li>
              )}
              {social.linkedin && (
                <li>
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
              {social.github && (
                <li>
                  <a
                    href={social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
              {social.x && (
                <li>
                  <a
                    href={social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    X <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <p className="font-mono tracking-wide">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
