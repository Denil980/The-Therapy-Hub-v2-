import React from 'react';
import type { MorphGeometry } from '../hooks/useScrollMorph';

interface ScrollMorphLayerProps {
  geometry: MorphGeometry;
  sourceImage: string;
  targetImage: string;
}

/**
 * Renders the fixed, pointer-events-none card layer that smoothly translates,
 * scales, and cross-fades between two section card slots during scroll.
 */
export const ScrollMorphLayer: React.FC<ScrollMorphLayerProps> = ({
  geometry,
  sourceImage,
  targetImage,
}) => {
  const isMorphing = geometry.active && geometry.progress > 0 && geometry.progress < 1;
  if (!isMorphing) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[15] pointer-events-none overflow-hidden border border-[#D9EBC8] bg-[#F2FAE9] shadow-2xl"
      style={{
        transform: `translate3d(${geometry.x}px, ${geometry.y}px, 0)`,
        width: `${geometry.width}px`,
        height: `${geometry.height}px`,
        borderRadius: `${geometry.borderRadius}px`,
        willChange: 'transform, width, height, border-radius',
      }}
    >
      <img
        src={sourceImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: Math.max(0, 1 - geometry.progress * 1.15) }}
      />
      <img
        src={targetImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: Math.min(1, geometry.progress * 1.15) }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#314C19]/15 via-transparent to-transparent" />
    </div>
  );
};
