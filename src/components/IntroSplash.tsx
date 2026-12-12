import React, { useEffect, useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { usePrefersReducedMotion } from '../hooks/useInViewOnce';

interface IntroSplashProps {
  onPhaseChange?: (exiting: boolean) => void;
  onComplete: () => void;
}

/**
 * Full-screen opening sequence:
 * 1. Traces a delicate botanical ring & illuminates the original THH logo on a dark backdrop.
 * 2. Smoothly fades out as the main website slides into view.
 */
export const IntroSplash: React.FC<IntroSplashProps> = ({
  onPhaseChange,
  onComplete,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onPhaseChange?.(true);
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      onPhaseChange?.(true);
    }, 1750);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2450);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, onPhaseChange, reducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    onPhaseChange?.(true);
    window.setTimeout(onComplete, 450);
  };

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ease-out ${
        exiting
          ? 'opacity-0 pointer-events-none scale-[1.03]'
          : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #1E3310 0%, #101B09 55%, #080E04 100%)',
      }}
    >
      {/* Subtle ambient glow behind logo */}
      <div
        aria-hidden="true"
        className={`absolute w-80 h-80 rounded-full blur-3xl transition-opacity duration-1000 ${
          exiting ? 'opacity-0' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(166,200,133,0.45) 0%, rgba(49,76,25,0) 70%)',
        }}
      />

      {/* Traced Ring + Illuminated Original THH Logo */}
      <div
        className={`relative flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52 transition-all duration-700 ease-out ${
          exiting ? 'opacity-0 scale-105 blur-[2px]' : 'opacity-100 scale-100'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="absolute inset-0 w-full h-full -rotate-90"
        >
          <circle
            cx="90"
            cy="90"
            r="80"
            fill="none"
            stroke="#D9EBC8"
            strokeWidth="1"
            strokeLinecap="round"
            className="tth-ring-trace"
          />
        </svg>

        <div className="relative overflow-hidden rounded-full p-4">
          <img
            src="/images/tth-logo-light.png"
            alt="The Therapy Hub logo"
            className="tth-logo-illuminate h-28 sm:h-32 w-auto object-contain select-none"
          />
          <div
            aria-hidden="true"
            className="tth-sheen-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </div>
      </div>

      {/* Brand Wordmark */}
      <div
        className={`mt-6 text-center transition-all duration-500 ${
          exiting ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="tth-intro-text-up font-heading text-2xl sm:text-3xl font-bold uppercase text-[#FBFCF5]">
          {CLINIC_INFO.name}
        </p>
        <p
          className="tth-intro-text-up mt-1.5 text-[10px] sm:text-xs font-medium uppercase text-[#A6C885]"
          style={{ animationDelay: '880ms' }}
        >
          {CLINIC_INFO.tagline}
        </p>
      </div>

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-7 right-7 text-xs font-medium tracking-wider uppercase text-[#D9EBC8]/60 hover:text-[#FBFCF5] transition-colors cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
};
