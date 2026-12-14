import gsap from 'gsap';

// 02 · Glass (ported from reference/lookbook-hover/js/effects/glass.js, gl.js, wipe.js, card.js)
//
// Hover a card and a drop of liquid glass swells from its middle and, in one
// movement, spreads over the whole card, round at first and squaring off as
// it grows, wobbling a little as it goes. Through it is the revealed card,
// magnified at first under the young drop's dome and settling flat as it
// spreads; just inside its edge the card is drawn out towards it, the
// colours splitting into fringes, and just outside it the resting surface is
// pulled in towards the drop.
//
// Leave and the glass draws back into the middle and is gone. Come back
// before it's gone and it spreads again.

export const GLASS_CONFIG = {
  duration: 1.3, // seconds for the glass to spread over the whole card
  ease: 'power3.out', // swells at once from the middle, slowing as it reaches the edges
  easeReverse: 'power3.out', // and on leaving draws back at once, slowing as it shrinks away
  edge: 25, // how far in from its edge the glass bends the card, in CSS pixels
  bend: 0.9, // how strongly it bends it there, as a multiple of that width
  pull: 44, // how far out from its edge it pulls the resting surface in, in CSS pixels
  pullBend: 0.65, // how strongly, as a multiple of that width
  fringe: 0.64, // how far the colours split where it bends, 0 for none
  dome: 0.1, // how much the young drop magnifies the card, 0 to 1
  wobble: 0.1, // how much the glass wobbles as it spreads, as a share of its size
} as const;

const ROUND = 5;

export const FULLSCREEN_VERTEX = `#version 300 es
const vec2 corners[3] = vec2[](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

export const GLASS_FRAGMENT = `#version 300 es
precision highp float;

uniform sampler2D uPhoto; // the resting image/surface, mipmapped
uniform sampler2D uCard; // the revealed card, painted from the page
uniform vec2 uResolution;
uniform vec2 uOrigin; // card bottom-left in shared canvas pixels
uniform float uPixel; // canvas pixels to a CSS pixel
uniform vec2 uCenter; // the glass's middle, in CSS pixels, y up
uniform vec2 uHalf; // its half width and half height, the same
uniform float uRound; // how square it is: 2, a circle; higher, a squarer tile with round corners
uniform vec4 uBend; // how far in from the edge the glass bends the card and how strongly, then how far out it pulls the resting surface in and how strongly
uniform float uFringe;
uniform float uDome; // how much the card is magnified now, 0 to 1
uniform float uWobble; // how much the outline wobbles now
uniform float uPhase;
uniform vec3 uBg; // section/card surface sRGB colour
uniform float uCornerRadius; // CSS px corner radius (0.0 for Phase 1)

out vec4 color;

// How far a point (CSS pixels) is outside the glass: below 0 inside it, and
// the outward direction of its outline there.
float glass(vec2 p, out vec2 outward) {
  vec2 q = p - uCenter;
  float angle = atan(q.y, q.x);
  vec2 half_ = uHalf * (1.0 + uWobble * (0.6 * sin(3.0 * angle + uPhase) + 0.4 * sin(5.0 * angle - 1.3 * uPhase)));
  vec2 a = max(abs(q / half_), vec2(1e-6));
  float g = pow(pow(a.x, uRound) + pow(a.y, uRound), 1.0 / uRound);
  vec2 grad = sign(q) * pow(a, vec2(uRound - 1.0)) * pow(g, 1.0 - uRound) / half_;
  float l = max(length(grad), 1e-6);
  outward = grad / l;
  return (g - 1.0) / l;
}

void main() {
  vec2 size = uResolution / uPixel;
  vec2 p = (gl_FragCoord.xy - uOrigin) / uPixel;
  float aa = 0.75 / uPixel;

  vec2 outward;
  float sd = glass(p, outward);
  float inside = 1.0 - smoothstep(-aa, aa, sd);

  // Inside: the card, magnified about the middle by the dome, and near the
  // edge seen from further in, most at the edge itself, so it's drawn out
  // towards it.
  float x = clamp(-sd / uBend.x, 0.0, 1.0); // 0 at the edge, 1 where the bending stops
  float off = -uBend.y * uBend.x * (1.0 - x) * (1.0 - x);

  // Outside: the resting surface near the edge seen from further out, so it's
  // pulled in towards the drop; no bending beyond uBend.z, where the page's
  // own surface shows.
  float y = clamp(sd / uBend.z, 0.0, 1.0); // 0 at the edge, 1 where the pull stops
  off = mix(off, uBend.w * uBend.z * (1.0 - y) * (1.0 - y), 1.0 - inside);

  // Red bends a little more than blue, so the colours split where it bends.
  vec3 c;
  for (int k = 0; k < 3; k++) {
    vec2 q = p + outward * off * (1.0 + uFringe * float(1 - k));
    vec3 card = texture(uCard, (uCenter + (q - uCenter) * (1.0 - uDome)) / size).rgb;
    vec3 photo = texture(uPhoto, q / size).rgb;
    c[k] = mix(photo, card, inside)[k];
  }

  // A young drop is a little milky.
  c = mix(c, vec3(1.0), 0.1 * uDome * inside);
  vec4 outColor = vec4(c, 1.0) * max(inside, 1.0 - step(1.0, y));

  if (uCornerRadius > 0.0) {
    vec2 cq = abs(p - 0.5 * size) - (0.5 * size - vec2(uCornerRadius));
    float cornerSd = length(max(cq, 0.0)) + min(max(cq.x, cq.y), 0.0) - uCornerRadius;
    float cornerMask = 1.0 - smoothstep(-aa, aa, cornerSd);
    outColor *= cornerMask;
  } else {
    // Keep uniform live for strict uniform binding when cornerRadius is 0
    outColor.rgb += uBg * 0.0;
  }

  color = outColor;
}`;

function compileProgram(
  gl: WebGL2RenderingContext,
  vertex: string,
  fragment: string,
): WebGLProgram | null {
  const p = gl.createProgram();
  if (!p) return null;
  const compiled: WebGLShader[] = [];
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      compiled.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(p);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('GlassGrid shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      compiled.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(p);
      return null;
    }
    gl.attachShader(p, shader);
    compiled.push(shader);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('GlassGrid program link error:', gl.getProgramInfoLog(p));
    compiled.forEach((s) => gl.deleteShader(s));
    gl.deleteProgram(p);
    return null;
  }
  compiled.forEach((s) => {
    gl.detachShader(p, s);
    gl.deleteShader(s);
  });
  return p;
}

function collectUniforms(
  gl: WebGL2RenderingContext,
  prog: WebGLProgram,
): Record<string, WebGLUniformLocation | null> {
  const u: Record<string, WebGLUniformLocation | null> = {};
  const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(prog, i);
    if (!info) continue;
    u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(prog, info.name);
  }
  return u;
}

function uploadTexture(
  gl: WebGL2RenderingContext,
  unit: number,
  source: HTMLImageElement | HTMLCanvasElement,
  { mipmaps = false, tex }: { mipmaps?: boolean; tex: WebGLTexture },
): WebGLTexture {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  if (mipmaps) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
}

/**
 * Paints a card surface (background, optional architectural grid/badges/buttons, and DOM typography)
 * onto an offscreen 2D canvas at `scale` device pixels per CSS pixel.
 */
export function paintSurface(
  paper: HTMLCanvasElement,
  surfaceEl: HTMLElement,
  cardEl: HTMLElement,
  scale: number,
) {
  const box = cardEl.getBoundingClientRect();
  if (box.width < 1 || box.height < 1) return;
  paper.width = Math.max(1, Math.round(box.width * scale));
  paper.height = Math.max(1, Math.round(box.height * scale));
  const ctx = paper.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, box.width, box.height);

  const surfaceStyle = getComputedStyle(surfaceEl);
  const cardStyle = getComputedStyle(cardEl);
  const bg =
    surfaceStyle.backgroundColor && surfaceStyle.backgroundColor !== 'rgba(0, 0, 0, 0)'
      ? surfaceStyle.backgroundColor
      : cardStyle.backgroundColor;

  const cornerRadius = parseFloat(cardStyle.borderTopLeftRadius) || 0;
  if (cornerRadius > 0) {
    drawRoundedRectPath(ctx, 0, 0, box.width, box.height, cornerRadius);
    ctx.clip();
  }

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, box.width, box.height);

  // Subtle architectural blueprint grid if present on resting surface
  const gridEl = surfaceEl.querySelector<HTMLElement>('[data-paint-grid]');
  if (gridEl) {
    const gridColor = gridEl.dataset.paintGrid || 'rgba(148, 163, 184, 0.08)';
    const step = 28;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = step; x < box.width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, box.height);
    }
    for (let y = step; y < box.height; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(box.width, y + 0.5);
    }
    ctx.stroke();
  }

  // Paint styled child boxes (StatusBadge pills, Button pills, status dots) in DOM order
  const descendants = surfaceEl.querySelectorAll<HTMLElement | SVGElement>('*');
  descendants.forEach((el) => {
    if (el instanceof HTMLElement && el.dataset.paintGrid !== undefined) return;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.opacity === '0') return;
    const x = r.left - box.left;
    const y = r.top - box.top;

    if (el.tagName.toLowerCase() === 'svg') {
      // Render Lucide right-arrow icon cleanly at exact DOM rect
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = Math.max(1.25, r.width * 0.11);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const sx = r.width / 24;
      const sy = r.height / 24;
      ctx.beginPath();
      ctx.moveTo(x + 5 * sx, y + 12 * sy);
      ctx.lineTo(x + 19 * sx, y + 12 * sy);
      ctx.moveTo(x + 12 * sx, y + 5 * sy);
      ctx.lineTo(x + 19 * sx, y + 12 * sy);
      ctx.lineTo(x + 12 * sx, y + 19 * sy);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const hasBg = s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)';
    const bw = parseFloat(s.borderTopWidth) || 0;
    const hasBorder = bw > 0 && s.borderTopColor && s.borderTopColor !== 'rgba(0, 0, 0, 0)';
    if (!hasBg && !hasBorder) return;

    const rad = parseFloat(s.borderTopLeftRadius) || 0;
    drawRoundedRectPath(ctx, x, y, r.width, r.height, rad);
    if (hasBg) {
      ctx.fillStyle = s.backgroundColor;
      ctx.fill();
    }
    if (hasBorder) {
      ctx.strokeStyle = s.borderTopColor;
      ctx.lineWidth = bw;
      ctx.stroke();
    }
  });

  // Paint card outer border if cardEl or surfaceEl has a border
  const borderWidth = parseFloat(surfaceStyle.borderTopWidth) || 0;
  if (borderWidth > 0 && surfaceStyle.borderTopColor !== 'rgba(0, 0, 0, 0)') {
    drawRoundedRectPath(
      ctx,
      borderWidth / 2,
      borderWidth / 2,
      box.width - borderWidth,
      box.height - borderWidth,
      Math.max(0, cornerRadius - borderWidth / 2),
    );
    ctx.strokeStyle = surfaceStyle.borderTopColor;
    ctx.lineWidth = borderWidth;
    ctx.stroke();
  }

  // Paint every text node faithfully, supporting both single-line and wrapped multi-line text
  const walker = document.createTreeWalker(surfaceEl, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const raw = node.textContent ?? '';
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const parent = node.parentElement;
    if (!parent) continue;

    const style = getComputedStyle(parent);
    if (style.visibility === 'hidden' || style.opacity === '0') continue;

    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = style.color;
    if ('letterSpacing' in ctx && style.letterSpacing && style.letterSpacing !== 'normal') {
      (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing =
        style.letterSpacing;
    } else if ('letterSpacing' in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '0px';
    }

    const transformText = (t: string) =>
      style.textTransform === 'uppercase'
        ? t.toUpperCase()
        : style.textTransform === 'lowercase'
          ? t.toLowerCase()
          : t;

    range.selectNodeContents(node);
    const rects = typeof range.getClientRects === 'function' ? range.getClientRects() : [];

    if (rects.length <= 1) {
      const r =
        typeof range.getBoundingClientRect === 'function'
          ? range.getBoundingClientRect()
          : parent.getBoundingClientRect();
      const text = transformText(trimmed);
      const metrics = ctx.measureText(text);
      const ascent =
        metrics.fontBoundingBoxAscent ??
        metrics.actualBoundingBoxAscent ??
        parseFloat(style.fontSize) * 0.8;
      ctx.fillText(text, r.left - box.left, r.top - box.top + ascent);
      continue;
    }

    // Wrapped text node: group word ranges by visual line rect top
    const words = Array.from(raw.matchAll(/\S+/g));
    const lines: Array<{ top: number; left: number; words: string[] }> = [];
    for (const match of words) {
      const start = match.index ?? 0;
      const end = start + match[0].length;
      range.setStart(node, start);
      range.setEnd(node, end);
      const wr = range.getBoundingClientRect();
      if (wr.width === 0 && wr.height === 0) continue;
      const lastLine = lines[lines.length - 1];
      if (!lastLine || Math.abs(wr.top - lastLine.top) > 2) {
        lines.push({ top: wr.top, left: wr.left, words: [match[0]] });
      } else {
        lastLine.words.push(match[0]);
      }
    }

    for (const line of lines) {
      const text = transformText(line.words.join(' '));
      const metrics = ctx.measureText(text);
      const ascent =
        metrics.fontBoundingBoxAscent ??
        metrics.actualBoundingBoxAscent ??
        parseFloat(style.fontSize) * 0.8;
      ctx.fillText(text, line.left - box.left, line.top - box.top + ascent);
    }
  }
}

export interface GlassCardEntry {
  cardEl: HTMLElement;
  revealedEl: HTMLElement;
  restingEl?: HTMLElement | null;
  imgEl?: HTMLImageElement | null;
  onSettledChange?: (settled: boolean) => void;
}

interface InternalCard {
  entry: GlassCardEntry;
  photoTex: WebGLTexture;
  cardTex: WebGLTexture;
  restingCanvas: HTMLCanvasElement;
  revealedCanvas: HTMLCanvasElement;
  state: { p: number };
  shown: boolean;
  settled: boolean;
  wasPausedByOffscreen: boolean;
  tween: gsap.core.Tween;
  vx: number;
  vy: number;
  vw: number;
  vh: number;
  width: number;
  height: number;
  cornerRadius: number;
  cleanups: Array<() => void>;
}

export interface GlassGridController {
  refresh: () => void;
  destroy: () => void;
}

export function createGlassGrid(
  gridEl: HTMLElement,
  entries: GlassCardEntry[],
  bgColor: [number, number, number],
  onFallback?: () => void,
): GlassGridController | null {
  if (entries.length === 0) return null;

  const canvas = document.createElement('canvas');
  canvas.className = 'pointer-events-none absolute inset-0 z-[15] h-full w-full';
  canvas.setAttribute('aria-hidden', 'true');

  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: true });
  if (!gl || gl.isContextLost()) {
    onFallback?.();
    return null;
  }

  const prog = compileProgram(gl, FULLSCREEN_VERTEX, GLASS_FRAGMENT);
  if (!prog) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    onFallback?.();
    return null;
  }

  gl.useProgram(prog);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const u = collectUniforms(gl, prog);

  gl.uniform1i(u.uPhoto, 0);
  gl.uniform1i(u.uCard, 1);
  gl.uniform1f(u.uFringe, GLASS_CONFIG.fringe);
  gl.uniform3f(u.uBg, bgColor[0], bgColor[1], bgColor[2]);

  gridEl.append(canvas);

  const motion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : 1;

  let isDestroyed = false;
  let isOffscreen = false;
  let internalCards: InternalCard[] = [];

  const renderAll = () => {
    if (isDestroyed || isOffscreen || gl.isContextLost()) return;
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    let hasActive = false;
    for (const card of internalCards) {
      if (card.state.p > 0) {
        hasActive = true;
        break;
      }
    }
    if (!hasActive) return;

    gl.enable(gl.SCISSOR_TEST);
    for (const card of internalCards) {
      const { p } = card.state;
      if (p <= 0 || card.vw < 1 || card.vh < 1) continue;

      const w = card.width;
      const h = card.height;
      const reach = 2 ** (1 / ROUND);
      const full: [number, number] = [
        0.5 * w * reach + GLASS_CONFIG.edge + 2,
        0.5 * h * reach + GLASS_CONFIG.edge + 2,
      ];
      const round = Math.min(full[0], full[1]) * p;
      const half: [number, number] = [
        gsap.utils.interpolate(round, full[0], p * p),
        gsap.utils.interpolate(round, full[1], p * p),
      ];
      const small = Math.min(1, Math.min(half[0], half[1]) / GLASS_CONFIG.pull);

      gl.scissor(card.vx, card.vy, card.vw, card.vh);
      gl.viewport(card.vx, card.vy, card.vw, card.vh);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, card.photoTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, card.cardTex);

      gl.uniform2f(u.uResolution, card.vw, card.vh);
      gl.uniform2f(u.uOrigin, card.vx, card.vy);
      gl.uniform1f(u.uPixel, card.vw / w);
      gl.uniform2f(u.uCenter, w / 2, h / 2);
      gl.uniform2f(u.uHalf, half[0], half[1]);
      gl.uniform4f(
        u.uBend,
        GLASS_CONFIG.edge * small,
        GLASS_CONFIG.bend,
        GLASS_CONFIG.pull * small,
        GLASS_CONFIG.pullBend,
      );
      gl.uniform1f(u.uRound, gsap.utils.interpolate(2, ROUND, p));
      gl.uniform1f(u.uDome, GLASS_CONFIG.dome * (1 - p));
      gl.uniform1f(u.uWobble, GLASS_CONFIG.wobble * Math.sin(Math.PI * p));
      gl.uniform1f(u.uPhase, gsap.ticker.time * 2);
      gl.uniform1f(u.uCornerRadius, card.cornerRadius);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };

  internalCards = entries.map((entry) => {
    const photoTex = gl.createTexture() as WebGLTexture;
    const cardTex = gl.createTexture() as WebGLTexture;
    const restingCanvas = document.createElement('canvas');
    const revealedCanvas = document.createElement('canvas');
    const state = { p: 0 };

    const card: InternalCard = {
      entry,
      photoTex,
      cardTex,
      restingCanvas,
      revealedCanvas,
      state,
      shown: false,
      settled: false,
      wasPausedByOffscreen: false,
      tween: null as unknown as gsap.core.Tween,
      vx: 0,
      vy: 0,
      vw: 1,
      vh: 1,
      width: 1,
      height: 1,
      cornerRadius: 0,
      cleanups: [],
    };

    const syncSettled = () => {
      const nextSettled = card.shown && card.state.p >= 0.999;
      if (nextSettled !== card.settled) {
        card.settled = nextSettled;
        entry.onSettledChange?.(nextSettled);
      }
    };

    card.tween = gsap.to(state, {
      p: 1,
      duration: GLASS_CONFIG.duration * motion,
      ease: GLASS_CONFIG.ease,
      easeReverse: GLASS_CONFIG.easeReverse,
      paused: true,
      onUpdate: () => {
        syncSettled();
        renderAll();
      },
      onComplete: () => {
        syncSettled();
        renderAll();
      },
      onReverseComplete: () => {
        syncSettled();
        renderAll();
      },
    });

    const enter = () => {
      card.shown = true;
      card.wasPausedByOffscreen = false;
      if (motion === 0) {
        card.state.p = 1;
        syncSettled();
        renderAll();
        return;
      }
      if (isOffscreen) {
        card.wasPausedByOffscreen = true;
        return;
      }
      card.tween.play();
    };

    const leave = () => {
      card.shown = false;
      card.wasPausedByOffscreen = false;
      syncSettled();
      if (motion === 0) {
        card.state.p = 0;
        syncSettled();
        renderAll();
        return;
      }
      if (isOffscreen) {
        card.tween.pause(0);
        syncSettled();
        return;
      }
      card.tween.reverse();
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') enter();
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') leave();
    };
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      const target = e.target as HTMLElement | null;
      if (card.shown && target?.closest('a, button')) return;
      if (card.shown) leave();
      else enter();
    };
    const onFocusIn = () => {
      if (!card.shown) enter();
    };
    const onFocusOut = (e: FocusEvent) => {
      const nextTarget = e.relatedTarget as Node | null;
      if (nextTarget && entry.cardEl.contains(nextTarget)) return;
      if (card.shown) leave();
    };

    entry.cardEl.addEventListener('pointerenter', onPointerEnter);
    entry.cardEl.addEventListener('pointerleave', onPointerLeave);
    entry.cardEl.addEventListener('pointerup', onPointerUp);
    entry.cardEl.addEventListener('focusin', onFocusIn);
    entry.cardEl.addEventListener('focusout', onFocusOut);

    card.cleanups.push(() => {
      entry.cardEl.removeEventListener('pointerenter', onPointerEnter);
      entry.cardEl.removeEventListener('pointerleave', onPointerLeave);
      entry.cardEl.removeEventListener('pointerup', onPointerUp);
      entry.cardEl.removeEventListener('focusin', onFocusIn);
      entry.cardEl.removeEventListener('focusout', onFocusOut);
    });

    if (entry.imgEl) {
      uploadTexture(gl, 0, entry.imgEl, { mipmaps: true, tex: photoTex });
    }

    return card;
  });

  const refresh = () => {
    if (isDestroyed || gl.isContextLost()) return;
    const gridRect = gridEl.getBoundingClientRect();
    if (gridRect.width < 1 || gridRect.height < 1) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvasW = Math.max(1, Math.round(gridRect.width * dpr));
    const canvasH = Math.max(1, Math.round(gridRect.height * dpr));
    if (canvas.width !== canvasW || canvas.height !== canvasH) {
      canvas.width = canvasW;
      canvas.height = canvasH;
    }

    for (const card of internalCards) {
      const rect = card.entry.cardEl.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) continue;
      card.width = rect.width;
      card.height = rect.height;
      card.vx = Math.round((rect.left - gridRect.left) * dpr);
      card.vy = Math.round((gridRect.bottom - rect.bottom) * dpr);
      card.vw = Math.max(1, Math.round(rect.width * dpr));
      card.vh = Math.max(1, Math.round(rect.height * dpr));
      card.cornerRadius = parseFloat(getComputedStyle(card.entry.cardEl).borderTopLeftRadius) || 0;

      const scale = card.vw / rect.width;
      if (!card.entry.imgEl && card.entry.restingEl) {
        paintSurface(card.restingCanvas, card.entry.restingEl, card.entry.cardEl, scale);
        uploadTexture(gl, 0, card.restingCanvas, { mipmaps: true, tex: card.photoTex });
      }
      paintSurface(card.revealedCanvas, card.entry.revealedEl, card.entry.cardEl, scale);
      uploadTexture(gl, 1, card.revealedCanvas, { mipmaps: false, tex: card.cardTex });
    }
    renderAll();
  };

  const resizeObserver = new ResizeObserver(() => refresh());
  resizeObserver.observe(gridEl);
  internalCards.forEach((card) => resizeObserver.observe(card.entry.cardEl));

  const intersectionObserver = new IntersectionObserver(
    (observerEntries) => {
      if (isDestroyed) return;
      const visible = observerEntries.some((entry) => entry.isIntersecting);
      if (!visible) {
        isOffscreen = true;
        for (const card of internalCards) {
          if (card.tween.isActive()) {
            card.wasPausedByOffscreen = true;
            card.tween.pause();
          }
        }
      } else {
        isOffscreen = false;
        for (const card of internalCards) {
          if (card.wasPausedByOffscreen) {
            card.wasPausedByOffscreen = false;
            if (card.shown) card.tween.play();
            else card.tween.reverse();
          }
        }
        renderAll();
      }
    },
    { threshold: 0 },
  );
  intersectionObserver.observe(gridEl);

  const onContextLost = (ev: Event) => {
    ev.preventDefault();
    if (!isDestroyed) onFallback?.();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  refresh();

  return {
    refresh,
    destroy: () => {
      if (isDestroyed) return;
      isDestroyed = true;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);

      for (const card of internalCards) {
        card.cleanups.forEach((fn) => fn());
        card.tween.kill();
        if (!gl.isContextLost()) {
          gl.deleteTexture(card.photoTex);
          gl.deleteTexture(card.cardTex);
        }
      }
      internalCards = [];

      if (!gl.isContextLost()) {
        if (vao) gl.deleteVertexArray(vao);
        gl.deleteProgram(prog);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
      canvas.remove();
    },
  };
}
