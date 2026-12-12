import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useInViewOnce, usePrefersReducedMotion } from '../hooks/useInViewOnce';

interface AutoScrollGalleryProps<T> {
  items: T[];
  keyExtractor: (item: T, idx: number) => string;
  renderCard: (item: T, idx: number) => React.ReactNode;
  speedPxPerSec?: number;
  staticGridClassName?: string;
}

/**
 * Renders a smooth horizontal auto-scrolling track ONLY when items.length > 3.
 * Includes left/right arrow controls and synchronized pagination dots below the track.
 * For 3 or fewer items, renders a clean static grid without auto-scroll.
 * Pauses on hover, focus, touch, or manual scroll, and respects prefers-reduced-motion.
 */
export function AutoScrollGallery<T>({
  items,
  keyExtractor,
  renderCard,
  speedPxPerSec = 38,
  staticGridClassName = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
}: AutoScrollGalleryProps<T>) {
  const shouldAutoScroll = items.length > 3;
  const reducedMotion = usePrefersReducedMotion();
  const { ref: sectionRef, hasEntered } = useInViewOnce<HTMLDivElement>({ threshold: 0.1 });
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const resumeTimerRef = useRef<number | null>(null);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const getStepWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 340;
    const firstCard = track.children[0] as HTMLElement;
    const gap = 20; // gap-5 = 1.25rem = 20px
    return firstCard.offsetWidth + gap;
  }, []);

  const syncActiveIndex = useCallback(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track || items.length === 0) return;
    const stepWidth = getStepWidth();
    const halfWidth = reducedMotion ? track.scrollWidth : track.scrollWidth / 2;
    const normalizedScroll =
      halfWidth > 0 ? ((scroller.scrollLeft % halfWidth) + halfWidth) % halfWidth : 0;
    const idx = Math.round(normalizedScroll / stepWidth) % items.length;
    setActiveIndex(idx);
  }, [getStepWidth, items.length, reducedMotion]);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const scroller = scrollerRef.current;
      const track = trackRef.current;
      if (!scroller || !track) return;
      pauseTemporarily();

      const stepWidth = getStepWidth();
      const halfWidth = reducedMotion ? track.scrollWidth : track.scrollWidth / 2;

      if (direction === -1 && scroller.scrollLeft < stepWidth && !reducedMotion && halfWidth > 0) {
        scroller.scrollLeft += halfWidth;
      }

      scroller.scrollBy({
        left: direction * stepWidth,
        behavior: 'smooth',
      });
    },
    [getStepWidth, pauseTemporarily, reducedMotion]
  );

  const scrollToIndex = useCallback(
    (idx: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      pauseTemporarily();
      const stepWidth = getStepWidth();
      scroller.scrollTo({
        left: idx * stepWidth,
        behavior: 'smooth',
      });
      setActiveIndex(idx);
    },
    [getStepWidth, pauseTemporarily]
  );

  useEffect(() => {
    if (!shouldAutoScroll || reducedMotion || !hasEntered || isPaused) return;

    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        scroller.scrollLeft += speedPxPerSec * dt;
        if (scroller.scrollLeft >= halfWidth) {
          scroller.scrollLeft -= halfWidth;
        }
        syncActiveIndex();
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasEntered, isPaused, reducedMotion, shouldAutoScroll, speedPxPerSec, syncActiveIndex]);

  if (!shouldAutoScroll) {
    return (
      <div className={staticGridClassName}>
        {items.map((item, idx) => (
          <div
            key={keyExtractor(item, idx)}
            className="tth-card-stagger"
            style={{ animationDelay: `${idx * 130}ms` }}
          >
            {renderCard(item, idx)}
          </div>
        ))}
      </div>
    );
  }

  const displayItems = reducedMotion ? items : [...items, ...items];

  return (
    <div
      ref={sectionRef}
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Left Arrow Button */}
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        aria-label="Previous gallery card"
        className="absolute left-2 sm:-left-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FBFCF5]/95 hover:bg-[#314C19] text-[#314C19] hover:text-[#FBFCF5] border border-[#D9EBC8] shadow-md flex items-center justify-center transition-all cursor-pointer active:scale-95"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={() => scrollByCard(1)}
        aria-label="Next gallery card"
        className="absolute right-2 sm:-right-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FBFCF5]/95 hover:bg-[#314C19] text-[#314C19] hover:text-[#FBFCF5] border border-[#D9EBC8] shadow-md flex items-center justify-center transition-all cursor-pointer active:scale-95"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div
        ref={scrollerRef}
        onScroll={syncActiveIndex}
        onTouchStart={pauseTemporarily}
        onPointerDown={pauseTemporarily}
        onWheel={pauseTemporarily}
        className="overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing"
        aria-label="Scrollable gallery"
      >
        <div ref={trackRef} className="flex gap-5 w-max">
          {displayItems.map((item, idx) => {
            const isClone = idx >= items.length;
            return (
              <div
                key={`${keyExtractor(item, idx % items.length)}-${isClone ? 'clone' : 'orig'}`}
                aria-hidden={isClone ? true : undefined}
                className={`w-[280px] sm:w-[320px] lg:w-[340px] shrink-0 ${
                  !isClone ? 'tth-card-stagger' : ''
                }`}
                style={!isClone ? { animationDelay: `${Math.min(idx, 5) * 110}ms` } : undefined}
              >
                {renderCard(item, idx % items.length)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Synchronized Pagination Dots (just above View Gallery button) */}
      <div
        className="mt-5 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Gallery slide indicators"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={keyExtractor(item, idx)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show gallery item ${idx + 1}`}
              onClick={() => scrollToIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-7 bg-[#314C19]'
                  : 'w-2.5 bg-[#D9EBC8] hover:bg-[#557A29]/60'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
