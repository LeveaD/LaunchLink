import { StrictMode } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { WebGLRevealCardGrid } from '../src/components/webgl/WebGLRevealCardGrid';
import { launchLinkProducts } from '../src/config/productsData';

describe('WebGLRevealCardGrid', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('falls back cleanly to standard Card layout in jsdom with zero console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <WebGLRevealCardGrid theme="dark" items={launchLinkProducts} />
      </MemoryRouter>,
    );

    expect(screen.getByText('LaunchLink Main')).toBeInTheDocument();
    expect(screen.getByText('TradeFlow')).toBeInTheDocument();
    expect(screen.getAllByText('IN DEVELOPMENT')).toHaveLength(2);
    expect(screen.getAllByText('FUTURE DIRECTION')).toHaveLength(2);
    expect(screen.getByRole('link', { name: /Enquire About LaunchLink Main/i })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('falls back to Card layout when prefers-reduced-motion is reduce', () => {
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
      <MemoryRouter>
        <WebGLRevealCardGrid theme="light" items={launchLinkProducts.slice(0, 2)} />
      </MemoryRouter>,
    );

    expect(container.querySelector('[data-webgl-card]')).toBeNull();
    expect(screen.getAllByText('IN DEVELOPMENT')).toHaveLength(2);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('shares ONE WebGL2 context across the entire grid and disposes cleanly on StrictMode unmount', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const loseContextMock = vi.fn();
    const deleteProgramMock = vi.fn();
    const deleteTextureMock = vi.fn();
    const deleteVertexArrayMock = vi.fn();
    const resizeDisconnectMock = vi.fn();
    const intersectionDisconnectMock = vi.fn();
    let webgl2CreationCount = 0;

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
      canvas: { width: 400, height: 260 },
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      clip: vi.fn(),
      beginPath: vi.fn(),
      roundRect: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      arcTo: vi.fn(),
      closePath: vi.fn(),
      stroke: vi.fn(),
      fill: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      measureText: () => ({ fontBoundingBoxAscent: 12 }),
    };

    const glMock = {
      VERTEX_SHADER: 0x8b31,
      FRAGMENT_SHADER: 0x8b30,
      COMPILE_STATUS: 0x8b81,
      LINK_STATUS: 0x8b82,
      ACTIVE_UNIFORMS: 0x8b86,
      TEXTURE0: 0x84c0,
      TEXTURE_2D: 0x0de1,
      TEXTURE_MIN_FILTER: 0x2801,
      TEXTURE_MAG_FILTER: 0x2800,
      TEXTURE_WRAP_S: 0x2802,
      TEXTURE_WRAP_T: 0x2803,
      LINEAR: 0x2601,
      LINEAR_MIPMAP_LINEAR: 0x2703,
      CLAMP_TO_EDGE: 0x812f,
      UNPACK_FLIP_Y_WEBGL: 0x9240,
      RGBA: 0x1908,
      UNSIGNED_BYTE: 0x1401,
      COLOR_BUFFER_BIT: 0x4000,
      SCISSOR_TEST: 0x0c11,
      TRIANGLES: 0x0004,
      isContextLost: () => false,
      createProgram: () => ({}),
      createShader: () => ({}),
      shaderSource: vi.fn(),
      compileShader: vi.fn(),
      getShaderParameter: () => true,
      attachShader: vi.fn(),
      linkProgram: vi.fn(),
      getProgramParameter: (_p: unknown, pname: number) => (pname === 0x8b86 ? 2 : true),
      getActiveUniform: (_p: unknown, idx: number) => ({
        name: idx === 0 ? 'uPhoto' : 'uCard',
      }),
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
      pixelStorei: vi.fn(),
      texImage2D: vi.fn(),
      generateMipmap: vi.fn(),
      texParameteri: vi.fn(),
      getUniformLocation: () => ({}),
      uniform1i: vi.fn(),
      uniform1f: vi.fn(),
      uniform2f: vi.fn(),
      uniform3f: vi.fn(),
      uniform4f: vi.fn(),
      disable: vi.fn(),
      enable: vi.fn(),
      scissor: vi.fn(),
      viewport: vi.fn(),
      clearColor: vi.fn(),
      clear: vi.fn(),
      drawArrays: vi.fn(),
      getExtension: (name: string) =>
        name === 'WEBGL_lose_context' ? { loseContext: loseContextMock } : null,
    };

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation((contextId: string) => {
      if (contextId === '2d') return ctx2d as unknown as CanvasRenderingContext2D;
      if (contextId === 'webgl2') {
        webgl2CreationCount += 1;
        return glMock as unknown as WebGL2RenderingContext;
      }
      return null;
    });

    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 600,
      bottom: 300,
      width: 600,
      height: 300,
      toJSON: () => ({}),
    } as DOMRect);

    const { container, unmount } = render(
      <StrictMode>
        <MemoryRouter>
          <WebGLRevealCardGrid theme="dark" items={launchLinkProducts} />
        </MemoryRouter>
      </StrictMode>,
    );

    await waitFor(() => {
      expect(container.querySelectorAll('canvas')).toHaveLength(1);
    });

    expect(webgl2CreationCount).toBe(1);

    unmount();

    expect(resizeDisconnectMock).toHaveBeenCalled();
    expect(intersectionDisconnectMock).toHaveBeenCalled();
    // 2 textures per card * 4 cards = 8 textures deleted
    expect(deleteTextureMock).toHaveBeenCalledTimes(8);
    expect(deleteProgramMock).toHaveBeenCalledTimes(1);
    expect(deleteVertexArrayMock).toHaveBeenCalledTimes(1);
    expect(loseContextMock).toHaveBeenCalledTimes(1);
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
