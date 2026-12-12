import React from 'react';

interface LeafCornerProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  light?: boolean;
}

export const LeafCorner: React.FC<LeafCornerProps> = ({
  position = 'bottom-right',
  className = '',
  light = false,
}) => {
  const posClasses: Record<NonNullable<LeafCornerProps['position']>, string> = {
    'top-left': 'top-0 left-0 rotate-180',
    'top-right': 'top-0 right-0 -scale-x-100 rotate-180',
    'bottom-left': 'bottom-0 left-0 -scale-x-100',
    'bottom-right': 'bottom-0 right-0',
  };

  const strokeColor = light ? '#D9EBC8' : '#557A29';
  const fillColor = light ? '#A6C885' : '#8DB360';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 140"
      fill="none"
      className={`pointer-events-none select-none absolute w-28 h-24 md:w-36 md:h-32 opacity-35 ${posClasses[position]} ${className}`}
    >
      <path
        d="M150 135C118 112 88 76 68 24"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M126 114C108 108 92 114 84 124C98 128 116 124 126 114Z"
        fill={fillColor}
        fillOpacity="0.4"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M110 92C90 80 72 86 64 98C80 104 98 100 110 92Z"
        fill={fillColor}
        fillOpacity="0.35"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M124 98C136 82 148 74 156 76C150 92 138 100 124 98Z"
        fill={fillColor}
        fillOpacity="0.35"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M92 68C74 52 54 56 44 68C60 76 78 76 92 68Z"
        fill={fillColor}
        fillOpacity="0.3"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M104 70C116 52 132 42 142 46C136 62 120 72 104 70Z"
        fill={fillColor}
        fillOpacity="0.3"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M76 42C66 24 54 18 44 20C52 34 64 42 76 42Z"
        fill={fillColor}
        fillOpacity="0.35"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
    </svg>
  );
};
