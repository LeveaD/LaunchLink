import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';

let pluginsRegistered = false;

export const MOTION_EASE = {
  /** Calibrated expo deceleration for masked headlines, hairlines, and section reveals */
  arch: 'launchlink.arch',
  /** Snappy mechanical cubic-bezier for tabs, accordions, and Flip layout transitions */
  mech: 'launchlink.mech',
} as const;

export const SCRAMBLE_CHARSET = '0123456789ABCDEF/_';

export function isMotionEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof window.matchMedia !== 'function') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')) return false;
  return true;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export function ensureMotionPlugins(): boolean {
  if (!isMotionEnabled()) return false;
  if (!pluginsRegistered) {
    gsap.registerPlugin(
      ScrollTrigger,
      SplitText,
      Flip,
      ScrambleTextPlugin,
      DrawSVGPlugin,
      CustomEase,
    );
    CustomEase.create(MOTION_EASE.arch, 'M0,0 C0.14,0.92 0.24,1 1,1');
    CustomEase.create(MOTION_EASE.mech, 'M0,0 C0.25,0.1 0.25,1 1,1');
    pluginsRegistered = true;
  }
  return true;
}

export function scrambleTelemetry(
  el: HTMLElement | null,
  finalText?: string,
  duration = 0.42,
): gsap.core.Tween | null {
  if (!el || !ensureMotionPlugins()) return null;
  const targetText = finalText ?? el.dataset.scrambleText ?? el.textContent ?? '';
  if (!el.dataset.scrambleText) {
    el.dataset.scrambleText = targetText;
  }
  return gsap.to(el, {
    duration,
    ease: 'none',
    scrambleText: {
      text: targetText,
      chars: SCRAMBLE_CHARSET,
      speed: 0.75,
    },
  });
}

export { gsap, ScrollTrigger, SplitText, Flip, DrawSVGPlugin };
