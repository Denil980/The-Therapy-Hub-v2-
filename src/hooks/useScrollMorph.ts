import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useInViewOnce';

export interface MorphGeometry {
  active: boolean;
  progress: number;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
}

const INITIAL_STATE: MorphGeometry = {
  active: false,
  progress: 0,
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  borderRadius: 24,
};

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Quintic smootherstep: zero velocity and zero acceleration at endpoints
 * for an unhurried, fluid transition.
 */
function smootherstep(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Computes scroll-driven geometry with inertia damping, interpolating smoothly
 * from `sourceRef` to `targetRef` on desktop viewports.
 */
export function useScrollMorph<
  TSource extends HTMLElement = HTMLDivElement,
  TTarget extends HTMLElement = HTMLDivElement,
>() {
  const sourceRef = useRef<TSource | null>(null);
  const targetRef = useRef<TTarget | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [geometry, setGeometry] = useState<MorphGeometry>(INITIAL_STATE);

  useEffect(() => {
    if (reducedMotion) {
      setGeometry(INITIAL_STATE);
      return;
    }

    let rafId = 0;
    let smoothedProgress = 0;
    let initialized = false;

    const tick = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 1024;
      const src = sourceRef.current;
      const tgt = targetRef.current;

      if (!isDesktop || !src || !tgt) {
        setGeometry((prev) => (prev.active ? INITIAL_STATE : prev));
        return;
      }

      const srcRect = src.getBoundingClientRect();
      const tgtRect = tgt.getBoundingClientRect();

      const srcDocTop = srcRect.top + window.scrollY;
      const tgtDocTop = tgtRect.top + window.scrollY;
      const startScroll = Math.max(24, srcDocTop - window.innerHeight * 0.32);
      const endScroll = Math.max(
        startScroll + 300,
        tgtDocTop - window.innerHeight * 0.26
      );

      const targetProgress = clamp01(
        (window.scrollY - startScroll) / (endScroll - startScroll)
      );

      if (!initialized) {
        smoothedProgress = targetProgress;
        initialized = true;
      } else {
        smoothedProgress += (targetProgress - smoothedProgress) * 0.12;
        if (Math.abs(targetProgress - smoothedProgress) < 0.0008) {
          smoothedProgress = targetProgress;
        }
      }

      const p = smootherstep(smoothedProgress);
      const lift = 1 + 0.025 * Math.sin(Math.PI * smoothedProgress);
      const w = lerp(srcRect.width, tgtRect.width, p) * lift;
      const h = lerp(srcRect.height, tgtRect.height, p) * lift;
      const baseX = lerp(srcRect.left, tgtRect.left, p);
      const baseY = lerp(srcRect.top, tgtRect.top, p);

      setGeometry({
        active: true,
        progress: smoothedProgress,
        x: baseX - (w - lerp(srcRect.width, tgtRect.width, p)) / 2,
        y: baseY - (h - lerp(srcRect.height, tgtRect.height, p)) / 2,
        width: w,
        height: h,
        borderRadius: lerp(24, 16, p),
      });

      if (Math.abs(targetProgress - smoothedProgress) > 0.0008) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [reducedMotion]);

  return { sourceRef, targetRef, geometry };
}

export interface ChainedMorphState {
  active: boolean;
  /** Index of the active transition (0 = slot0->slot1, etc.), or -1 when docked */
  morphStage: number;
  /** Which slot index is currently docked & visible statically, or -1 while morphing */
  dockedIndex: number;
  progress: number;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
}

const INITIAL_CHAINED: ChainedMorphState = {
  active: false,
  morphStage: -1,
  dockedIndex: 0,
  progress: 0,
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  borderRadius: 24,
};

/**
 * Multi-stage scroll-driven morph across 3+ section card slots on desktop,
 * using continuous inertia damping and quintic smootherstep easing.
 */
export function useChainedScrollMorph(slotCount: number) {
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const reducedMotion = usePrefersReducedMotion();
  const [state, setState] = useState<ChainedMorphState>(INITIAL_CHAINED);

  const setSlotRef = (index: number) => (el: HTMLDivElement | null) => {
    slotRefs.current[index] = el;
  };

  useEffect(() => {
    if (reducedMotion || slotCount < 2) {
      setState(INITIAL_CHAINED);
      return;
    }

    let rafId = 0;
    // Continuous global timeline in [0, slotCount - 1]
    let smoothedGlobal = 0;
    let initialized = false;

    const tick = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 1024;
      const rects = slotRefs.current
        .slice(0, slotCount)
        .map((el) => el?.getBoundingClientRect() ?? null);

      if (!isDesktop || rects.some((r) => r === null)) {
        setState((prev) => (prev.active ? INITIAL_CHAINED : prev));
        return;
      }

      const validRects = rects as DOMRect[];
      const docTops = validRects.map((r) => r.top + window.scrollY);
      const vh = window.innerHeight;
      const sy = window.scrollY;

      let prevEnd = 0;
      const stages: Array<{ start: number; end: number }> = [];

      for (let i = 0; i < slotCount - 1; i++) {
        // Hold the card docked while the user views section `i` and its sub-cards,
        // then glide smoothly into section `i + 1` as they scroll past.
        const start =
          i === 0
            ? Math.max(40, docTops[i] - vh * 0.1)
            : Math.max(prevEnd + 90, docTops[i] - vh * 0.08);
        const end = Math.max(start + 240, docTops[i + 1] - vh * 0.34);
        stages.push({ start, end });
        prevEnd = end;
      }

      // Compute continuous target timeline value in [0, slotCount - 1]
      let targetGlobal = slotCount - 1;
      if (sy <= stages[0].start) {
        targetGlobal = 0;
      } else {
        for (let i = 0; i < stages.length; i++) {
          const { start, end } = stages[i];
          if (sy <= end) {
            targetGlobal = i + clamp01((sy - start) / (end - start));
            break;
          }
          const nextStart = stages[i + 1]?.start ?? Infinity;
          if (sy < nextStart) {
            targetGlobal = i + 1;
            break;
          }
        }
      }

      if (!initialized) {
        smoothedGlobal = targetGlobal;
        initialized = true;
      } else {
        // Gentle inertia damping (~11% per frame) so wheel notches glide smoothly
        smoothedGlobal += (targetGlobal - smoothedGlobal) * 0.11;
        if (Math.abs(targetGlobal - smoothedGlobal) < 0.001) {
          smoothedGlobal = targetGlobal;
        }
      }

      const eps = 0.004;
      const nearestSlot = Math.round(smoothedGlobal);

      if (Math.abs(smoothedGlobal - nearestSlot) <= eps) {
        setState({
          ...INITIAL_CHAINED,
          active: true,
          dockedIndex: nearestSlot,
          progress: nearestSlot === 0 ? 0 : 1,
        });
      } else {
        const stageIdx = Math.min(
          slotCount - 2,
          Math.max(0, Math.floor(smoothedGlobal))
        );
        const raw = clamp01(smoothedGlobal - stageIdx);
        const p = smootherstep(raw);

        const a = validRects[stageIdx];
        const b = validRects[stageIdx + 1];
        const rA = stageIdx === 0 ? 24 : 16;
        const rB = stageIdx + 1 === slotCount - 1 ? 24 : 16;

        const lift = 1 + 0.025 * Math.sin(Math.PI * raw);
        const baseW = lerp(a.width, b.width, p);
        const baseH = lerp(a.height, b.height, p);
        const w = baseW * lift;
        const h = baseH * lift;
        const baseX = lerp(a.left, b.left, p);
        const baseY = lerp(a.top, b.top, p);

        setState({
          active: true,
          morphStage: stageIdx,
          dockedIndex: -1,
          progress: raw,
          x: baseX - (w - baseW) / 2,
          y: baseY - (h - baseH) / 2,
          width: w,
          height: h,
          borderRadius: lerp(rA, rB, p),
        });
      }

      if (Math.abs(targetGlobal - smoothedGlobal) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [reducedMotion, slotCount]);

  return { setSlotRef, state };
}
