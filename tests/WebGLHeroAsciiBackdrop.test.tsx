import { StrictMode } from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { WebGLHeroAsciiBackdrop } from '../src/components/webgl/WebGLHeroAsciiBackdrop';

describe('WebGLHeroAsciiBackdrop', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders nothing cleanly in jsdom without WebGL errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { container } = render(<WebGLHeroAsciiBackdrop />);

    expect(container.querySelector('[data-webgl-ascii]')).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('disables itself when prefers-reduced-motion is reduce', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );

    render(<WebGLHeroAsciiBackdrop ariaLabel="ASCII test surface" />);

    expect(screen.queryByRole('img', { name: 'ASCII test surface' })).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('mounts and unmounts cleanly under React 18 StrictMode with zero console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const removeSpy = vi.spyOn(window, 'clearTimeout');

    const { unmount } = render(
      <StrictMode>
        <WebGLHeroAsciiBackdrop geometry="launchlink" />
      </StrictMode>,
    );

    unmount();
    expect(errorSpy).not.toHaveBeenCalled();
    removeSpy.mockRestore();
  });

  it('registers passive pointermove/pointerleave tracking listeners without pointerdown and removes them on unmount', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    class MockResizeObserver {
      observe() {}
      disconnect() {}
    }
    class MockIntersectionObserver {
      observe() {}
      disconnect() {}
    }
    vi.stubGlobal('WebGL2RenderingContext', function WebGL2RenderingContext() {});
    vi.stubGlobal('ResizeObserver', MockResizeObserver);
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.stubGlobal('navigator', { ...navigator, userAgent: 'Mozilla/5.0' });

    const surface = document.createElement('section');
    document.body.appendChild(surface);
    const addSpy = vi.spyOn(surface, 'addEventListener');
    const removeSpy = vi.spyOn(surface, 'removeEventListener');
    const surfaceRef = { current: surface };

    const { container, unmount } = render(
      <WebGLHeroAsciiBackdrop geometry="launchlink" trackingSurfaceRef={surfaceRef} />,
    );

    const canvas = container.querySelector('[data-logo-canvas]');
    expect(canvas).not.toBeNull();
    expect(canvas?.className).toContain('pointer-events-none');
    expect(surface.className).not.toContain('cursor-grab');

    const moveCall = addSpy.mock.calls.find(([event]) => event === 'pointermove');
    const leaveCall = addSpy.mock.calls.find(([event]) => event === 'pointerleave');
    const downCall = addSpy.mock.calls.find(([event]) => event === 'pointerdown');

    expect(moveCall).toBeDefined();
    expect(moveCall?.[2]).toEqual({ passive: true });
    expect(leaveCall).toBeDefined();
    expect(leaveCall?.[2]).toEqual({ passive: true });
    expect(downCall).toBeUndefined();

    unmount();

    expect(removeSpy).toHaveBeenCalledWith('pointermove', moveCall?.[1]);
    expect(removeSpy).toHaveBeenCalledWith('pointerleave', leaveCall?.[1]);
    expect(errorSpy).not.toHaveBeenCalled();

    surface.remove();
  });
});

