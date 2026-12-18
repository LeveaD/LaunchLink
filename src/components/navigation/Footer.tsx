import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { BrandMark } from './Header';
import {
  gsap,
  SplitText,
  MOTION_EASE,
  ensureMotionPlugins,
} from '../../motion/system';

export function Footer() {
  const { contact, social } = siteConfig;
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const scope = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!scope || !wordmark || !ensureMotionPlugins()) return;

    let mounted = true;
    let split: SplitText | null = null;
    const ctx = gsap.context(() => { }, scope);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
      if (!mounted || !wordmarkRef.current) return;
      ctx.add(() => {
        split = SplitText.create(wordmarkRef.current!, {
          type: 'chars',
          mask: 'chars',
          onSplit(self) {
            return gsap.from(self.chars, {
              yPercent: 110,
              duration: 0.72,
              stagger: 0.032,
              ease: MOTION_EASE.arch,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: wordmarkRef.current,
                start: 'top 98%',
                once: true,
              },
            });
          },
        });
      });
    });

    return () => {
      mounted = false;
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      data-theme="dark"
      className="relative overflow-hidden bg-dark-primary border-t border-white/15 text-[#9A9891]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Architectural Index Grid */}
        <div className="grid grid-cols-1 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-12 gap-y-12 lg:gap-x-8">
          <div className="lg:col-span-5 lg:pr-8">
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-display text-lg font-bold tracking-[-0.03em] text-[#4B5BFF]"
            >
              <BrandMark className="h-5 w-5 text-[#F2F0EA]" />
              <span>{siteConfig.companyName}</span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#9A9891]">
              {siteConfig.tagline} Practical software engineered for real operations.
            </p>
            <div className="mt-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#5E5D58]">
              <span className="h-1.5 w-1.5 bg-[#2938E8]" aria-hidden="true" />
              <span>
                {contact.address ? `${contact.address}, ${contact.location}` : contact.location}
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5D58]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/approach" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Insights
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5D58]">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-[#9A9891] transition-colors hover:text-[#F2F0EA]">
                  Products
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5E5D58]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-[#F2F0EA] underline decoration-[#2938E8] underline-offset-4 transition-colors hover:text-white"
                >
                  Start a Conversation →
                </Link>
              </li>
              {contact.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${contact.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#F2F0EA] transition-colors"
                  >
                    WhatsApp: {contact.whatsapp} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-[#F2F0EA] transition-colors">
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
                    className="inline-flex items-center gap-1 hover:text-[#F2F0EA] transition-colors"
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
                    className="inline-flex items-center gap-1 hover:text-[#F2F0EA] transition-colors"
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
                    className="inline-flex items-center gap-1 hover:text-[#F2F0EA] transition-colors"
                  >
                    X <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Monumental Masked Display Wordmark */}
        <div aria-hidden="true" className="select-none overflow-hidden py-8 md:py-12">
          <p
            ref={wordmarkRef}
            className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.82] text-[14.2vw] xl:text-[184px] text-[#3546F5] whitespace-nowrap"
          >
            LAUNCHLINK
          </p>
        </div>

        {/* Bottom Copyright & Datum Line */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-6 font-mono text-xs text-[#5E5D58] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}