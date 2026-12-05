import React from 'react';

export const BottomWaveDecoration = () => (
  <div className="pointer-events-none select-none overflow-hidden w-full h-14 relative mt-auto shrink-0">
    <svg
      viewBox="0 0 1200 110"
      preserveAspectRatio="none"
      className="w-full h-full"
    >
      <path
        d="M520,110 C680,45 940,15 1200,45 L1200,110 Z"
        fill="#A6D9A1"
        fillOpacity="0.65"
      />
      <path
        d="M680,110 C860,55 1040,35 1200,5 L1200,110 Z"
        fill="#16834F"
        fillOpacity="0.88"
      />
    </svg>
  </div>
);

export default function BottomWave() {
  return <BottomWaveDecoration />;
}
