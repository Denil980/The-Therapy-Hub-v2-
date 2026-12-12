import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP + ScrollTrigger full-page scroll snap for desktop treatment sections:
 * - Pins each section as it reaches the viewport below the sticky navbar (`pinSpacing: true` prevents overlap).
 * - Pauses scrolling for 2 seconds when a new section enters.
 * - Smoothly fades out the previous section and reveals the active section with zero premature popping.
 * - Cleans up all ScrollTriggers, pin-spacers, and listeners on unmount.
 */
export function useGsapScrollSnap(pauseMs = 2000) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isLocked = false;
    let lockTimer: number | null = null;
    let activeIdx = 0;

    const pauseScroll = () => {
      isLocked = true;
      if (lockTimer) window.clearTimeout(lockTimer);
      lockTimer = window.setTimeout(() => {
        isLocked = false;
      }, pauseMs);
    };

    const preventScroll = (e: Event) => {
      if (isLocked) e.preventDefault();
    };

    const preventScrollKeys = (e: KeyboardEvent) => {
      if (!isLocked) return;
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(
          e.key
        )
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('keydown', preventScrollKeys);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const sections = gsap.utils.toArray<HTMLElement>(
        container.querySelectorAll('[data-gsap-section]')
      );

      if (!sections.length) return;

      const inners = sections.map(
        (sec) => sec.querySelector<HTMLElement>('[data-gsap-inner]') || sec
      );

      // Initialize first section visible; subsequent sections gently dimmed until entered
      inners.forEach((inner, i) => {
        gsap.set(inner, { opacity: i === 0 ? 1 : 0.35, y: i === 0 ? 0 : 14 });
      });

      const activateSection = (nextIdx: number) => {
        if (nextIdx === activeIdx) {
          gsap.to(inners[nextIdx], {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          return;
        }

        const prevIdx = activeIdx;
        activeIdx = nextIdx;

        // Fade out previous section cleanly
        if (inners[prevIdx]) {
          gsap.to(inners[prevIdx], {
            opacity: 0.2,
            y: -10,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        // Reveal newly entered section
        if (inners[nextIdx]) {
          gsap.to(inners[nextIdx], {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        // Pause scrolling for 2 seconds
        pauseScroll();
      };

      sections.forEach((section, idx) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 80px',
          end: '+=35%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          snap: {
            snapTo: 0,
            duration: { min: 0.25, max: 0.55 },
            ease: 'power2.inOut',
          },
          onEnter: () => activateSection(idx),
          onEnterBack: () => activateSection(idx),
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      mm.revert();
      if (lockTimer) window.clearTimeout(lockTimer);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('keydown', preventScrollKeys);
    };
  }, [pauseMs]);

  return containerRef;
}
