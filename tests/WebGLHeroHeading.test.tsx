import { StrictMode } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { WebGLHeroHeading } from '../src/components/webgl/WebGLHeroHeading';

describe('WebGLHeroHeading', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders semantic h1 and visible text safely in jsdom with zero console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <WebGLHeroHeading lines={['Practical Software & Systems Engineered for Real Business Operations.']} />,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Practical Software & Systems Engineered for Real Business Operations\./i,
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByText(/Practical Software & Systems/i).length).toBeGreaterThanOrEqual(1);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('renders plain DOM text without masking when prefers-reduced-motion is reduce', () => {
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

    const { container } = render(
      <WebGLHeroHeading lines={['Practical Software & Systems Engineered for Real Business Operations.']} />,
    );

    const effectEl = container.querySelector('[data-effect="caustics"]');
    expect(effectEl).not.toHaveClass('is-masked');
    expect(effectEl?.getAttribute('data-webgl-pending')).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('falls back to visible DOM text with zero console errors when WebGL2 context creation returns null', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    vi.stubGlobal('WebGL2RenderingContext', class {});
    const observeMock = vi.fn();
    const disconnectMock = vi.fn();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = observeMock;
        disconnect = disconnectMock;
        unobserve = vi.fn();
      },
    );
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = vi.fn();
        disconnect = vi.fn();
        unobserve = vi.fn();
      },
    );

    const ctx2d = {
      canvas: { width: 100, height: 40 },
      setTransform: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      getImageData: vi.fn((_x: number, _y: number, w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4).fill(255),
      })),
    };

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation((contextId: string) => {
      if (contextId === '2d') return ctx2d as unknown as CanvasRenderingContext2D;
      return null;
    });

    const { container, unmount } = render(
      <WebGLHeroHeading lines={['THE TIDE TURNS']} />,
    );

    await waitFor(() => {
      const effectEl = container.querySelector('[data-effect="caustics"]');
      expect(effectEl).not.toHaveClass('is-masked');
    });

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('disposes WebGL resources and disconnects observers cleanly on StrictMode unmount', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const loseContextMock = vi.fn();
    const deleteProgramMock = vi.fn();
    const deleteTextureMock = vi.fn();
    const deleteVertexArrayMock = vi.fn();
    const resizeDisconnectMock = vi.fn();
    const intersectionDisconnectMock = vi.fn();

    vi.stubGlobal('WebGL2RenderingContext', class {});
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        disconnect = resizeDisconnectMock;
        unobserve = vi.fn();
      },
    );
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = vi.fn();
        disconnect = intersectionDisconnectMock;
        unobserve = vi.fn();
      },
    );

    const ctx2d = {
      canvas: { width: 100, height: 40 },
      setTransform: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      getImageData: vi.fn((_x: number, _y: number, w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4).fill(255),
      })),
    };

    const glMock = {
      VERTEX_SHADER: 0x8b31,
      FRAGMENT_SHADER: 0x8b30,
      LINK_STATUS: 0x8b82,
      TEXTURE0: 0x84c0,
      TEXTURE_2D: 0x0de1,
      TEXTURE_MIN_FILTER: 0x2801,
      TEXTURE_MAG_FILTER: 0x2800,
      TEXTURE_WRAP_S: 0x2802,
      TEXTURE_WRAP_T: 0x2803,
      LINEAR: 0x2601,
      CLAMP_TO_EDGE: 0x812f,
      MAX_TEXTURE_SIZE: 0x0d33,
      RGBA8: 0x8058,
      RGBA: 0x1908,
      UNSIGNED_BYTE: 0x1401,
      TRIANGLES: 0x0004,
      isContextLost: () => false,
      createProgram: () => ({}),
      createShader: () => ({}),
      shaderSource: vi.fn(),
      compileShader: vi.fn(),
      attachShader: vi.fn(),
      linkProgram: vi.fn(),
      getProgramParameter: () => true,
      detachShader: vi.fn(),
      deleteShader: vi.fn(),
      deleteProgram: deleteProgramMock,
      useProgram: vi.fn(),
      createVertexArray: () => ({}),
      bindVertexArray: vi.fn(),
      deleteVertexArray: deleteVertexArrayMock,
      activeTexture: vi.fn(),
      createTexture: () => ({}),
      bindTexture: vi.fn(),
      deleteTexture: deleteTextureMock,
      texParameteri: vi.fn(),
      getUniformLocation: () => ({}),
      uniform1i: vi.fn(),
      uniform1f: vi.fn(),
      uniform2f: vi.fn(),
      uniform4f: vi.fn(),
      getParameter: () => 4096,
      texImage2D: vi.fn(),
      viewport: vi.fn(),
      drawArrays: vi.fn(),
      getExtension: (name: string) => (name === 'WEBGL_lose_context' ? { loseContext: loseContextMock } : null),
    };

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation((contextId: string) => {
      if (contextId === '2d') return ctx2d as unknown as CanvasRenderingContext2D;
      if (contextId === 'webgl2') return glMock as unknown as WebGL2RenderingContext;
      return null;
    });

    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 400,
      bottom: 80,
      width: 400,
      height: 80,
      toJSON: () => ({}),
    } as DOMRect);

    const { container, unmount } = render(
      <StrictMode>
        <WebGLHeroHeading lines={['THE TIDE TURNS']} />
      </StrictMode>,
    );

    await waitFor(() => {
      expect(container.querySelector('canvas.gl-text.is-visible')).toBeInTheDocument();
    });

    unmount();

    expect(resizeDisconnectMock).toHaveBeenCalled();
    expect(intersectionDisconnectMock).toHaveBeenCalled();
    expect(deleteProgramMock).toHaveBeenCalled();
    expect(deleteTextureMock).toHaveBeenCalled();
    expect(deleteVertexArrayMock).toHaveBeenCalled();
    expect(loseContextMock).toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
