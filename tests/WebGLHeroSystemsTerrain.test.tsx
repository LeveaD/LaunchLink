import { StrictMode } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { WebGLHeroSystemsTerrain } from '../src/components/webgl/WebGLHeroSystemsTerrain';

describe('WebGLHeroSystemsTerrain', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it('renders nothing cleanly in jsdom without WebGL errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { container } = render(<WebGLHeroSystemsTerrain />);

    expect(container.querySelector('[data-webgl-terrain]')).toBeNull();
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

    render(<WebGLHeroSystemsTerrain ariaLabel="Terrain test surface" />);

    expect(screen.queryByRole('img', { name: 'Terrain test surface' })).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('mounts and unmounts cleanly under React 18 StrictMode with zero console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { unmount } = render(
      <StrictMode>
        <WebGLHeroSystemsTerrain activeStage={2} />
      </StrictMode>,
    );

    unmount();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('disposes terrain & packet geometries, materials, renderer, and passive pointer listeners on unmount', async () => {
    vi.resetModules();
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const geomDispose = vi.fn();
    const matDispose = vi.fn();
    const rendererDispose = vi.fn();
    const forceContextLoss = vi.fn();

    vi.doMock('three', async () => {
      const actual = await vi.importActual<typeof import('three')>('three');
      class MockWebGLRenderer {
        capabilities = { isWebGL2: true };
        outputColorSpace = actual.LinearSRGBColorSpace;
        setClearColor = vi.fn();
        setPixelRatio = vi.fn();
        setSize = vi.fn();
        render = vi.fn();
        dispose = rendererDispose;
        forceContextLoss = forceContextLoss;
      }
      class MockGeometry {
        boundingSphere: unknown = null;
        morphAttributes: Record<string, unknown> = {};
        attributes: Record<string, unknown> = { position: {}, uv: {} };
        index = {};
        groups: unknown[] = [];
        rotateX = vi.fn();
        setAttribute = vi.fn();
        dispose = geomDispose;
      }
      class MockShaderMaterial {
        uniforms: Record<string, { value: unknown }>;
        constructor(params: { uniforms?: Record<string, { value: unknown }> } = {}) {
          this.uniforms = params.uniforms ?? {};
        }
        dispose = matDispose;
      }
      return {
        ...actual,
        WebGLRenderer: MockWebGLRenderer,
        PlaneGeometry: MockGeometry,
        InstancedBufferGeometry: MockGeometry,
        ShaderMaterial: MockShaderMaterial,
      };
    });

    class MockResizeObserver {
      observe() {}
      disconnect() {}
    }
    class MockIntersectionObserver {
      private cb: IntersectionObserverCallback;
      constructor(cb: IntersectionObserverCallback) {
        this.cb = cb;
      }
      observe() {
        this.cb(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
      }
      disconnect() {}
    }
    vi.stubGlobal('WebGL2RenderingContext', function WebGL2RenderingContext() {});
    vi.stubGlobal('ResizeObserver', MockResizeObserver);
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.stubGlobal('navigator', { ...navigator, userAgent: 'Mozilla/5.0' });

    const { WebGLHeroSystemsTerrain: MockedTerrain } = await import(
      '../src/components/webgl/WebGLHeroSystemsTerrain'
    );

    const surface = document.createElement('section');
    document.body.appendChild(surface);
    const addSpy = vi.spyOn(surface, 'addEventListener');
    const removeSpy = vi.spyOn(surface, 'removeEventListener');
    const surfaceRef = { current: surface };

    const { container, unmount } = render(
      <MockedTerrain activeStage={2} trackingSurfaceRef={surfaceRef} />,
    );

    const canvas = container.querySelector('[data-terrain-canvas]');
    expect(canvas?.className).toContain('pointer-events-none');

    await waitFor(() => {
      expect(addSpy.mock.calls.some(([ev]) => ev === 'pointermove')).toBe(true);
    });

    const moveCall = addSpy.mock.calls.find(([ev]) => ev === 'pointermove');
    const leaveCall = addSpy.mock.calls.find(([ev]) => ev === 'pointerleave');
    const downCall = addSpy.mock.calls.find(([ev]) => ev === 'pointerdown');

    expect(moveCall?.[2]).toEqual({ passive: true });
    expect(leaveCall?.[2]).toEqual({ passive: true });
    expect(downCall).toBeUndefined();

    unmount();

    expect(removeSpy).toHaveBeenCalledWith('pointermove', moveCall?.[1]);
    expect(removeSpy).toHaveBeenCalledWith('pointerleave', leaveCall?.[1]);
    // terrainGeom + packetBaseGeom + packetInstancedGeom = 3; terrainMat + packetMat = 2
    expect(geomDispose).toHaveBeenCalledTimes(3);
    expect(matDispose).toHaveBeenCalledTimes(2);
    expect(rendererDispose).toHaveBeenCalledTimes(1);
    expect(forceContextLoss).toHaveBeenCalledTimes(1);
    expect(errorSpy).not.toHaveBeenCalled();

    surface.remove();
  });
});
