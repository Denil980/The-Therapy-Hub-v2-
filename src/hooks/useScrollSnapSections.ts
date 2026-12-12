import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useInViewOnce';

/**
 * Enables CSS Scroll Snap on desktop and uses IntersectionObserver to:
 * 1. Detect when a section enters the viewport.
 * 2. Apply `.tth-section-fade-out` to the previous section.
 * 3. Pause scrolling for 2 seconds (`pauseMs = 2000`) before allowing navigation to the next.
 */
export function useScrollSnapSections(pauseMs = 2000) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [fadedOutIndex, setFadedOutIndex] = useState<number | null>(null);
  const [isScrollPaused, setIsScrollPaused] = useState(false);

  const activeIndexRef = useRef(0);
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const rootEl = document.documentElement;
    rootEl.classList.add('tth-scroll-snap');

    const lockScrollForPause = () => {
      isLockedRef.current = true;
      setIsScrollPaused(true);

      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
      }

      lockTimerRef.current = window.setTimeout(() => {
        isLockedRef.current = false;
        setIsScrollPaused(false);
        setFadedOutIndex(null);
      }, pauseMs);
    };

    const preventWhilePaused = (e: Event) => {
      if (isLockedRef.current) {
        e.preventDefault();
      }
    };

    const preventKeysWhilePaused = (e: KeyboardEvent) => {
      if (!isLockedRef.current) return;
      const scrollKeys = [
        'ArrowDown',
        'ArrowUp',
        'PageDown',
        'PageUp',
        'Space',
        ' ',
        'Home',
        'End',
      ];
      if (scrollKeys.includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventWhilePaused, { passive: false });
    window.addEventListener('touchmove', preventWhilePaused, { passive: false });
    window.addEventListener('keydown', preventKeysWhilePaused);

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-snap-section]')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1024) return;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute('data-snap-index');
          const nextIdx = idxAttr ? Number(idxAttr) : -1;
          if (nextIdx < 0 || nextIdx === activeIndexRef.current) continue;

          const prevIdx = activeIndexRef.current;
          activeIndexRef.current = nextIdx;
          setActiveIndex(nextIdx);
          setFadedOutIndex(prevIdx);
          lockScrollForPause();
          break;
        }
      },
      { threshold: 0.55 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      rootEl.classList.remove('tth-scroll-snap');
      observer.disconnect();
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      window.removeEventListener('wheel', preventWhilePaused);
      window.removeEventListener('touchmove', preventWhilePaused);
      window.removeEventListener('keydown', preventKeysWhilePaused);
    };
  }, [pauseMs, reducedMotion]);

  const getSectionSnapProps = (index: number) => ({
    'data-snap-section': true,
    'data-snap-index': index,
    className: `tth-snap-section ${
      fadedOutIndex === index ? 'tth-section-fade-out' : ''
    }`,
  });

  return { activeIndex, fadedOutIndex, isScrollPaused, getSectionSnapProps };
}
