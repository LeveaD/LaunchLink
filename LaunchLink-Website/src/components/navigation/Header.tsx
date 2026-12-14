import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';

const primaryLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Approach', to: '/approach' },
];

const companyLinks = [
  { label: 'About', to: '/about', desc: 'Mission, pillars & engineering focus' },
  { label: 'Projects', to: '/projects', desc: 'Portfolio & technical demonstrations' },
  { label: 'Insights', to: '/insights', desc: 'Upcoming operational perspectives' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const companyMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setCompanyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handlePointerDown(e: MouseEvent) {
      if (companyOpen && companyMenuRef.current && !companyMenuRef.current.contains(e.target as Node)) {
        setCompanyOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [companyOpen]);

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
    <>
      <header
        className={`sticky top-0 z-50 h-16 lg:h-[76px] transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? 'bg-dark-primary/90 border-b border-white/10 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)]'
            : 'bg-dark-primary/75 border-b border-white/[0.06]'
        }`}
      >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3 font-display text-xl font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-dark-card border border-white/15 transition-colors group-hover:border-brand-cyan/50">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan shadow-[0_0_10px_rgba(6,182,212,0.75)]" />
          </span>
          <span className="flex items-baseline gap-2">
            <span>LaunchLink</span>
            <span className="hidden xl:inline font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
              SYS.ENG
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-1">
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white/10 text-white shadow-[0_1px_0_0_rgba(255,255,255,0.12)_inset]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="relative" ref={companyMenuRef}>
              <button
                type="button"
                onClick={() => setCompanyOpen((v) => !v)}
                aria-expanded={companyOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                  companyOpen
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                Company
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    companyOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {companyOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-64 rounded-xl border border-white/15 bg-dark-card/95 p-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                >
                  {companyLinks.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `group/item flex items-start justify-between rounded-lg px-3 py-2.5 transition-colors ${
                          isActive
                            ? 'bg-brand-primary/20 text-white'
                            : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                        }`
                      }
                    >
                      <div>
                        <p className="text-sm font-medium leading-none">{item.label}</p>
                        <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover/item:text-brand-cyan" />
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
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
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

      {/* Mobile Drawer rendered outside header backdrop-blur containing block */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-dark-primary border-t border-white/10 p-6 overflow-y-auto flex flex-col justify-between shadow-2xl"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {[...primaryLinks, ...companyLinks].map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium min-h-[44px] flex items-center justify-between border transition-colors ${
                    isActive
                      ? 'bg-brand-primary/20 border-brand-primary/40 text-white'
                      : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-slate-500">0{idx + 1}</span>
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
    </>
  );
}
