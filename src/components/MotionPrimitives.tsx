import React, { useEffect, useState } from 'react';
import { useInViewOnce, usePrefersReducedMotion } from '../hooks/useInViewOnce';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';

interface RevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

const HIDDEN_TRANSFORMS: Record<RevealDirection, string> = {
  up: 'translate3d(0, 22px, 0)',
  down: 'translate3d(0, -22px, 0)',
  left: 'translate3d(-24px, 0, 0)',
  right: 'translate3d(24px, 0, 0)',
  scale: 'scale(0.96)',
  none: 'none',
};

/**
 * Reusable scroll-triggered reveal container. Plays once when entering the viewport.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  delayMs = 0,
  durationMs = 600,
  className = '',
}) => {
  const { ref, hasEntered, reducedMotion } = useInViewOnce<HTMLDivElement>();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: hasEntered ? 1 : 0,
        transform: hasEntered ? 'translate3d(0, 0, 0) scale(1)' : HIDDEN_TRANSFORMS[direction],
        transitionProperty: 'opacity, transform',
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delayMs}ms`,
        willChange: hasEntered ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
};

interface AnimatedHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  wordDelayMs?: number;
  baseDelayMs?: number;
  accentWord?: string;
  accentClassName?: string;
}

/**
 * Staggered word-by-word heading reveal triggered once on viewport entry.
 * Uses inline-block word wrappers without changing layout metrics (zero CLS).
 */
export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  wordDelayMs = 65,
  baseDelayMs = 0,
  accentWord,
  accentClassName = 'text-[#314C19]',
}) => {
  const { ref, hasEntered, reducedMotion } = useInViewOnce<HTMLHeadingElement>({
    threshold: 0.2,
  });

  const words = text.split(' ');

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span className={accentWord && word === accentWord ? accentClassName : undefined}>
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const isAccent = accentWord && word === accentWord;
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <span
                aria-hidden="true"
                className={`inline-block ${isAccent ? accentClassName : ''}`}
                style={{
                  opacity: hasEntered ? 1 : 0,
                  transform: hasEntered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 70%, 0)',
                  transitionProperty: 'opacity, transform',
                  transitionDuration: '580ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${baseDelayMs + idx * wordDelayMs}ms`,
                }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};

interface TypingTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  startDelayMs?: number;
  showCursor?: boolean;
  accentWord?: string;
  accentClassName?: string;
}

/**
 * Smooth typing animation with zero layout shift (reserves exact text dimensions underneath).
 */
export const TypingText: React.FC<TypingTextProps> = ({
  text,
  className = '',
  speedMs = 34,
  startDelayMs = 180,
  showCursor = true,
  accentWord,
  accentClassName = 'text-[#314C19]',
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const [count, setCount] = useState<number>(reducedMotion ? text.length : 0);
  const [done, setDone] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setCount(text.length);
      setDone(true);
      return;
    }

    setCount(0);
    setDone(false);

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            if (intervalId) window.clearInterval(intervalId);
            setDone(true);
            return prev;
          }
          return prev + 1;
        });
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [reducedMotion, speedMs, startDelayMs, text]);

  const accentStart = accentWord ? text.lastIndexOf(accentWord) : -1;
  const visibleSlice = text.slice(0, count);
  const beforeAccent =
    accentStart >= 0 ? visibleSlice.slice(0, Math.min(count, accentStart)) : visibleSlice;
  const accentPart =
    accentStart >= 0 && count > accentStart ? visibleSlice.slice(accentStart) : '';

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Invisible full text reserves exact layout width & height to prevent CLS */}
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {beforeAccent}
        {accentPart && <span className={accentClassName}>{accentPart}</span>}
        {showCursor && !reducedMotion && !done && (
          <span className="tth-typing-cursor" />
        )}
      </span>
    </span>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  delayMs?: number;
  requireScroll?: boolean;
  className?: string;
}

/**
 * Counts smoothly from 0 to `target` once when entering the viewport.
 * When `requireScroll` is true, waits until the user starts scrolling from the top.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  durationMs = 1400,
  delayMs = 0,
  requireScroll = false,
  className = '',
}) => {
  const { ref, hasEntered, reducedMotion } = useInViewOnce<HTMLSpanElement>({
    threshold: 0.2,
  });
  const [hasScrolled, setHasScrolled] = useState<boolean>(
    () => !requireScroll || (typeof window !== 'undefined' && window.scrollY > 10)
  );
  const [value, setValue] = useState<number>(reducedMotion ? target : 0);

  useEffect(() => {
    if (!requireScroll || hasScrolled || reducedMotion) return;
    const onScroll = () => {
      if (window.scrollY > 10) {
        setHasScrolled(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasScrolled, reducedMotion, requireScroll]);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    if (!hasEntered || !hasScrolled) return;

    let rafId = 0;
    let startTime: number | null = null;

    const timeoutId = window.setTimeout(() => {
      const step = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Smooth easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * target));
        if (t < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };
      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [delayMs, durationMs, hasEntered, hasScrolled, reducedMotion, target]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
};
