import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';

const primaryLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Approach', to: '/approach' },
];

const companyLinks = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setCompanyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
        if (companyOpen) {
          setCompanyOpen(false);
        }
      }

      if (e.key === 'Tab' && mobileOpen && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, companyOpen]);

  useEffect(() => {
    if (mobileOpen && drawerRef.current) {
      const firstLink = drawerRef.current.querySelector<HTMLElement>('a[href]');
      firstLink?.focus();
    }
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 h-16 lg:h-[72px] transition-colors duration-200 backdrop-blur-md ${scrolled
          ? 'bg-dark-primary/95 border-b border-white/10'
          : 'bg-dark-primary/85 border-b border-transparent'
        }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-primary/20 border border-brand-primary/40">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan" />
          </span>
          LaunchLink
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors py-1 border-b-2 ${isActive
                  ? 'text-white border-brand-primary'
                  : 'text-slate-300 border-transparent hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setCompanyOpen((v) => !v)}
              aria-expanded={companyOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded"
            >
              Company <ChevronDown className="h-4 w-4" />
            </button>
            {companyOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-44 rounded-lg border border-white/10 bg-dark-card p-1.5 shadow-xl"
              >
                {companyLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm ${isActive
                        ? 'bg-brand-primary/20 text-white font-medium'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <Button to="/contact" className="px-4 py-2 text-sm">
            Start a Conversation
          </Button>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-dark-primary border-t border-white/10 p-6 overflow-y-auto flex flex-col justify-between"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {[...primaryLinks, ...companyLinks].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-base font-medium min-h-[44px] flex items-center ${isActive
                    ? 'bg-brand-primary/20 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-6 border-t border-white/10">
            <Button to="/contact" className="w-full">
              Start a Conversation
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
