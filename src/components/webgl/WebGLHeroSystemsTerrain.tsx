import React, { useEffect, useRef, useState } from 'react';
import type { Color, Vector2 } from 'three';
import { PACKET_FRAG, PACKET_VERT, TERRAIN_FRAG, TERRAIN_VERT } from './terrainShaders';

export type TerrainStageIndex = 0 | 1 | 2;

const FRAME_SLACK_MS = 8;
const MAX_DPR = 2;

interface StagePreset {
  relief: number;
  terrace: number;
  contourDensity: number;
  contourStrength: number;
  scanWeight: number;
  gridBoost: number;
  packetIntensity: number;
  packetSpeed: number;
}

const STAGE_PRESETS: Record<TerrainStageIndex, StagePreset> = {
  // 01 / DIAGNOSE: High topographic relief + active contours + slow scanning sweep
  0: {
    relief: 1.38,
    terrace: 0.25,
    contourDensity: 3.1,
    contourStrength: 0.85,
    scanWeight: 1.0,
    gridBoost: 0.95,
    packetIntensity: 0.42,
    packetSpeed: 0.6,
  },
  // 02 / ARCHITECT: Calibrated orthogonal terraces + sharper blueprint grid & intersections
  1: {
    relief: 0.62,
    terrace: 0.92,
    contourDensity: 2.6,
    contourStrength: 0.58,
    scanWeight: 0.0,
    gridBoost: 1.38,
    packetIntensity: 0.72,
    packetSpeed: 0.85,
  },
  // 03 / DELIVER: Live 90-degree system routing packets across machined terrain shelves
  2: {
    relief: 0.94,
    terrace: 0.68,
    contourDensity: 2.8,
    contourStrength: 0.68,
    scanWeight: 0.14,
    gridBoost: 1.15,
    packetIntensity: 1.0,
    packetSpeed: 1.32,
  },
};

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function canSupportWebGL2(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof WebGL2RenderingContext === 'undefined') return false;
  if (typeof ResizeObserver === 'undefined') return false;
  if (typeof IntersectionObserver === 'undefined') return false;
  if (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')) return false;
  return true;
}

/** Deterministic PRNG for orthogonal packet loops aligned to major 4.0-unit grid lines. */
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface TerrainRuntime {
  morphToStage: (stage: TerrainStageIndex) => void;
  morphTween: gsap.core.Timeline | null;
}

export interface WebGLHeroSystemsTerrainProps {
  activeStage?: TerrainStageIndex;
  trackingSurfaceRef?: React.RefObject<HTMLElement | null>;
  className?: string;
  ariaLabel?: string;
}

export function WebGLHeroSystemsTerrain({
  activeStage = 2,
  trackingSurfaceRef,
  className = '',
  ariaLabel = 'Interactive 3D architectural systems topography and routing simulation',
}: WebGLHeroSystemsTerrainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runtimeRef = useRef<TerrainRuntime | null>(null);
  const activeStageRef = useRef<TerrainStageIndex>(activeStage);
  activeStageRef.current = activeStage;

  const [ready, setReady] = useState(false);
  const [disabled] = useState(() => !canSupportWebGL2() || getPrefersReducedMotion());

  // React smoothly when Hero plinth stage changes without recreating WebGL resources
  useEffect(() => {
    runtimeRef.current?.morphToStage(activeStage);
  }, [activeStage]);

  useEffect(() => {
    if (disabled) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const trackingSurface: HTMLElement = trackingSurfaceRef?.current ?? container;
    let cancelled = false;
    let raf = 0;
    let settleTimer = 0;
    let visible = true;
    const reduced = getPrefersReducedMotion();

    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;
    let onContextLost: ((e: Event) => void) | null = null;
    let onPointerMove: ((e: PointerEvent) => void) | null = null;
    let onPointerLeave: (() => void) | null = null;
    let cleanupWebGL: (() => void) | null = null;

    const init = async () => {
      const [THREE, gsapMod] = await Promise.all([import('three'), import('gsap')]);
      if (cancelled) return;

      const gsapInstance = gsapMod.default;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      if (!renderer.capabilities.isWebGL2) {
        renderer.dispose();
        return;
      }

      renderer.setClearColor(new THREE.Color(0x0a0a09) as Color, 0);
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.25, 115);
      const baseCamPos = new THREE.Vector3(0, 5.4, 14.0);
      const baseLookTarget = new THREE.Vector3(0, 1.55, -18.5);
      camera.position.copy(baseCamPos);
      camera.lookAt(baseLookTarget);

      const isCompact =
        window.innerWidth < 768 || (window.matchMedia?.('(pointer: coarse)').matches ?? false);
      const terrainSegs = isCompact ? 128 : 256;
      const packetCount = isCompact ? 60 : 84;

      const initialPreset = STAGE_PRESETS[activeStageRef.current];

      // Shared live simulation uniforms
      const uTime = { value: 0 };
      const uRelief = { value: initialPreset.relief };
      const uTerrace = { value: initialPreset.terrace };
      const uCursorXZ = { value: new THREE.Vector2(99, 99) as Vector2 };
      const uCursorActive = { value: 0 };
      const uCursorRadius = { value: 4.2 };
      const uContourDensity = { value: initialPreset.contourDensity };
      const uContourStrength = { value: initialPreset.contourStrength };
      const uScanZ = { value: -26 };
      const uScanWeight = { value: initialPreset.scanWeight };
      const uGridBoost = { value: initialPreset.gridBoost };
      const uPacketIntensity = { value: initialPreset.packetIntensity };
      const uPacketSpeed = { value: initialPreset.packetSpeed };
      const uReveal = { value: 0 };

      // 1. Analytic Anti-Aliased 3D Architectural Terrain
      const terrainGeom = new THREE.PlaneGeometry(116, 116, terrainSegs, terrainSegs);
      terrainGeom.rotateX(-Math.PI / 2);

      const terrainMat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: TERRAIN_VERT,
        fragmentShader: TERRAIN_FRAG,
        uniforms: {
          uTime,
          uRelief,
          uTerrace,
          uCursorXZ,
          uCursorActive,
          uCursorRadius,
          uContourDensity,
          uContourStrength,
          uScanZ,
          uScanWeight,
          uGridBoost,
          uReveal,
        },
        transparent: true,
        depthWrite: true,
      });

      const terrainMesh = new THREE.Mesh(terrainGeom, terrainMat);
      terrainMesh.position.set(0, 0, -28);
      scene.add(terrainMesh);

      // 2. GPU-Instanced 90-Degree System Routing Packets
      const packetBaseGeom = new THREE.PlaneGeometry(1, 1, 16, 1);
      const packetInstancedGeom = new THREE.InstancedBufferGeometry();
      packetInstancedGeom.index = packetBaseGeom.index;
      packetInstancedGeom.attributes.position = packetBaseGeom.attributes.position;
      packetInstancedGeom.attributes.uv = packetBaseGeom.attributes.uv;
      packetInstancedGeom.instanceCount = packetCount;
      packetInstancedGeom.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -28), 110);

      const routeOrigins = new Float32Array(packetCount * 2);
      const routeSpans = new Float32Array(packetCount * 2);
      const speeds = new Float32Array(packetCount);
      const phases = new Float32Array(packetCount);
      const lengths = new Float32Array(packetCount);

      const rand = createRng(70813);
      for (let i = 0; i < packetCount; i++) {
        // Quantized cleanly onto 4.0-unit major grid lines across [-40..+40] X and [-56..+12] Z
        const gx = Math.floor(rand() * 20 - 10) * 4;
        const gz = Math.floor(rand() * 17 - 14) * 4;
        const sx = (Math.floor(rand() * 4) + 1) * 4 * (rand() > 0.5 ? 1 : -1);
        const sz = (Math.floor(rand() * 4) + 1) * 4 * (rand() > 0.5 ? 1 : -1);

        routeOrigins[i * 2] = gx;
        routeOrigins[i * 2 + 1] = gz;
        routeSpans[i * 2] = sx;
        routeSpans[i * 2 + 1] = sz;
        speeds[i] = 2.6 + rand() * 3.8;
        phases[i] = rand();
        lengths[i] = 2.2 + rand() * 1.9;
      }

      packetInstancedGeom.setAttribute(
        'aRouteOrigin',
        new THREE.InstancedBufferAttribute(routeOrigins, 2),
      );
      packetInstancedGeom.setAttribute(
        'aRouteSpan',
        new THREE.InstancedBufferAttribute(routeSpans, 2),
      );
      packetInstancedGeom.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(speeds, 1));
      packetInstancedGeom.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
      packetInstancedGeom.setAttribute('aLength', new THREE.InstancedBufferAttribute(lengths, 1));

      const packetMat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: PACKET_VERT,
        fragmentShader: PACKET_FRAG,
        uniforms: {
          uTime,
          uRelief,
          uTerrace,
          uCursorXZ,
          uCursorActive,
          uCursorRadius,
          uPacketSpeed,
          uPacketIntensity,
          uReveal,
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });

      const packetMesh = new THREE.Mesh(packetInstancedGeom, packetMat);
      packetMesh.frustumCulled = false;
      scene.add(packetMesh);

      const measure = () => {
        const rect = container.getBoundingClientRect();
        const width = Math.max(rect.width, 1);
        const height = Math.max(rect.height, 1);
        const dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1);

        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const morphToStage = (stage: TerrainStageIndex) => {
        const rt = runtimeRef.current;
        if (!rt || cancelled) return;
        const p = STAGE_PRESETS[stage];

        rt.morphTween?.kill();
        const tl = gsapInstance.timeline();
        tl.to(uRelief, { value: p.relief, duration: 1.05, ease: 'power3.inOut' }, 0);
        tl.to(uTerrace, { value: p.terrace, duration: 1.05, ease: 'power3.inOut' }, 0);
        tl.to(uContourDensity, { value: p.contourDensity, duration: 0.9, ease: 'power2.out' }, 0);
        tl.to(uContourStrength, { value: p.contourStrength, duration: 0.9, ease: 'power2.out' }, 0);
        tl.to(uScanWeight, { value: p.scanWeight, duration: 0.85, ease: 'power2.out' }, 0);
        tl.to(uGridBoost, { value: p.gridBoost, duration: 0.95, ease: 'power2.out' }, 0);
        tl.to(uPacketIntensity, { value: p.packetIntensity, duration: 0.95, ease: 'power2.out' }, 0);
        tl.to(uPacketSpeed, { value: p.packetSpeed, duration: 0.95, ease: 'power2.out' }, 0);
        rt.morphTween = tl;
      };

      const introTl = gsapInstance.timeline();
      introTl.to(uReveal, { value: 1.0, duration: 1.3, ease: 'power2.out' }, 0);

      runtimeRef.current = {
        morphToStage,
        morphTween: introTl,
      };

      measure();

      // Real-time ground plane raycaster + weighted parallax sway
      const raycaster = new THREE.Raycaster();
      const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.2);
      const ndcPointer = new THREE.Vector2(0, 0);
      const hitPoint = new THREE.Vector3();

      let targetCursorX = 0;
      let targetCursorZ = -8;
      let cursorX = 0;
      let cursorZ = -8;
      let targetCursorActive = 0;
      let cursorActive = 0;

      let targetNdcX = 0;
      let targetNdcY = 0;
      let camSwayX = 0;
      let camSwayY = 0;

      onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch' || reduced || !visible) return;
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        targetNdcX = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
        targetNdcY = THREE.MathUtils.clamp(1 - ((event.clientY - rect.top) / rect.height) * 2, -1, 1);

        ndcPointer.set(targetNdcX, targetNdcY);
        raycaster.setFromCamera(ndcPointer, camera);

        const hit = raycaster.ray.intersectPlane(groundPlane, hitPoint);
        if (hit && hitPoint.distanceTo(camera.position) < 82) {
          targetCursorX = THREE.MathUtils.clamp(hitPoint.x, -42, 42);
          targetCursorZ = THREE.MathUtils.clamp(hitPoint.z, -64, 16);
          if (cursorActive < 0.05) {
            cursorX = targetCursorX;
            cursorZ = targetCursorZ;
          }
          targetCursorActive = 1;
        } else {
          targetCursorActive = 0;
        }
      };

      onPointerLeave = () => {
        targetCursorActive = 0;
        targetNdcX = 0;
        targetNdcY = 0;
      };

      onContextLost = (event: Event) => {
        event.preventDefault();
        cancelAnimationFrame(raf);
        raf = 0;
        setReady(false);
      };

      const onResize = () => {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(measure, 150);
      };

      let lastFrameTime = performance.now();
      let simTime = 0;

      const stepFrame = (now: number) => {
        raf = requestAnimationFrame(stepFrame);
        const rawDtMs = now - lastFrameTime;
        if (rawDtMs < 1000 / 60 - FRAME_SLACK_MS) return;
        lastFrameTime = now;

        const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
        if (!reduced) {
          simTime += dt;
        }

        const cursorK = 1 - Math.exp(-9.5 * dt);
        cursorX += (targetCursorX - cursorX) * cursorK;
        cursorZ += (targetCursorZ - cursorZ) * cursorK;
        cursorActive += (targetCursorActive - cursorActive) * (1 - Math.exp(-7.0 * dt));

        // Weighted architectural camera parallax
        const swayK = 1 - Math.exp(-4.2 * dt);
        camSwayX += (targetNdcX * 1.15 - camSwayX) * swayK;
        camSwayY += (targetNdcY * 0.45 - camSwayY) * swayK;

        camera.position.set(
          baseCamPos.x + camSwayX,
          baseCamPos.y + camSwayY,
          baseCamPos.z,
        );
        camera.lookAt(
          baseLookTarget.x + camSwayX * 0.25,
          baseLookTarget.y,
          baseLookTarget.z,
        );

        uTime.value = simTime;
        uCursorXZ.value.set(cursorX, cursorZ);
        uCursorActive.value = cursorActive;
        // Stage 01 diagnostic sweeping scan wave loops smoothly -36 .. +10
        uScanZ.value = -36 + ((simTime * 5.8) % 46);

        renderer.render(scene, camera);
      };

      const startLoop = () => {
        if (raf !== 0 || cancelled || !visible || reduced) return;
        lastFrameTime = performance.now();
        raf = requestAnimationFrame(stepFrame);
      };

      const stopLoop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      canvas.addEventListener('webglcontextlost', onContextLost);
      trackingSurface.addEventListener('pointermove', onPointerMove, { passive: true });
      trackingSurface.addEventListener('pointerleave', onPointerLeave, { passive: true });

      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(container);
      visibilityObserver = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) startLoop();
        else stopLoop();
      });
      visibilityObserver.observe(container);

      cleanupWebGL = () => {
        runtimeRef.current?.morphTween?.kill();
        runtimeRef.current = null;
        stopLoop();
        terrainGeom.dispose();
        terrainMat.dispose();
        packetBaseGeom.dispose();
        packetInstancedGeom.dispose();
        packetMat.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };

      if (cancelled) {
        cleanupWebGL();
        cleanupWebGL = null;
        return;
      }

      setReady(true);
      startLoop();
    };

    void init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      raf = 0;
      window.clearTimeout(settleTimer);
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      if (onContextLost) canvas.removeEventListener('webglcontextlost', onContextLost);
      if (onPointerMove) trackingSurface.removeEventListener('pointermove', onPointerMove);
      if (onPointerLeave) trackingSurface.removeEventListener('pointerleave', onPointerLeave);
      cleanupWebGL?.();
      cleanupWebGL = null;
    };
  }, [disabled, trackingSurfaceRef]);

  if (disabled) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      data-webgl-terrain
      className={`pointer-events-none ${className || 'relative'}`}
    >
      <canvas
        ref={canvasRef}
        data-terrain-canvas
        className={`pointer-events-none block h-full w-full transition-opacity duration-500 ease-out ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
