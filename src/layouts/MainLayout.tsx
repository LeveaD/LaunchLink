import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/navigation/Header';
import { Footer } from '../components/navigation/Footer';
import { CustomCursor } from '../components/ui/CustomCursor';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
      }
    } catch {
      // Ignore in environments where scrollTo is not implemented (e.g., jsdom)
    }
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-dark-primary">
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
