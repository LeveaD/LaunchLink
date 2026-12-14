import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

export function Footer() {
  const { contact, social } = siteConfig;

  return (
    <footer className="bg-dark-primary border-t border-white/10 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="font-display text-xl font-bold text-white">
              {siteConfig.companyName}
            </Link>
            <p className="mt-3 max-w-sm text-sm text-slate-400">
              {siteConfig.tagline} Practical software, systems, and digital solutions for businesses.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500">
              {contact.address ? `${contact.address}, ${contact.location}` : contact.location}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/approach" className="hover:text-white">Our Approach</Link></li>
              <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link to="/insights" className="hover:text-white">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/industries" className="hover:text-white">Industries</Link></li>
              <li><Link to="/solutions" className="hover:text-white">Solutions</Link></li>
              <li><Link to="/products" className="hover:text-white">Products</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/contact" className="text-brand-primary-light hover:text-white font-medium">
                  Start a Conversation →
                </Link>
              </li>
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-white">
                    {contact.email}
                  </a>
                </li>
              )}
              {social.linkedin && (
                <li>
                  <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    LinkedIn
                  </a>
                </li>
              )}
              {social.github && (
                <li>
                  <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    GitHub
                  </a>
                </li>
              )}
              {social.x && (
                <li>
                  <a href={social.x} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    X
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
