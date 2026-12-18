import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { AppRouter } from '../src/app/router';
import { siteConfig } from '../src/config/siteConfig';

function renderRoute(initialRoute: string) {
  return render(
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <MemoryRouter initialEntries={[initialRoute]}>
          <AppRouter />
        </MemoryRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

describe('LaunchLink Website Routing — All 10 Pages + 404', () => {
  it.each([
    ['/', /Practical Software & Systems Engineered for Real Business Operations/i],
    ['/about', /Engineering Built on Business Understanding/i],
    ['/services', /Software & Systems Engineering Services/i],
    ['/industries', /Technology Grounded in Industry Reality/i],
    ['/solutions', /Practical Solutions for Operational Bottlenecks/i],
    ['/products', /Our Product Portfolio & Direction/i],
    ['/approach', /From Business Understanding to Working Systems/i],
    ['/projects', /Work, Prototypes & Technical Demonstrations/i],
    ['/insights', /Engineering & Operational Perspectives/i],
    ['/contact', /Start a Conversation\./i],
    ['/unknown-page', /Page Not Found/i],
  ])('renders %s', async (route, headingRegex) => {
    renderRoute(route);
    await waitFor(
      () => {
        expect(screen.getByRole('heading', { level: 1, name: headingRegex })).toBeInTheDocument();
      },
      { timeout: 4000 },
    );
  });

  it('displays accurate product statuses on /products', async () => {
    renderRoute('/products');
    await waitFor(() => {
      expect(screen.getAllByText('IN DEVELOPMENT').length).toBe(2);
      expect(screen.getAllByText('FUTURE DIRECTION').length).toBe(2);
    });
  });

  it('does not expose fake placeholder domain or pending strings in siteConfig', () => {
    expect(siteConfig.siteUrl).not.toContain('example.com');
    expect(siteConfig.contact.email).not.toContain('Confirmation Pending');
  });
});
