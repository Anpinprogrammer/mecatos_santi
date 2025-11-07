import * as React from 'react';

export function ElSantoLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="El Santo POS Logo"
    >
      <g transform="translate(5, 5) scale(0.9)">
        {/* Halo */}
        <ellipse
          cx="50"
          cy="15"
          rx="20"
          ry="5"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="4"
        />
        {/* Taco Shell */}
        <path
          d="M 10 50 C 10 20, 90 20, 90 50 L 80 85 C 80 95, 20 95, 20 85 Z"
          fill="hsl(var(--primary))"
        />
        {/* Fillings - Lettuce */}
        <path
          d="M 15 50 Q 20 40, 25 50 T 35 50 T 45 50 T 55 50 T 65 50 T 75 50 T 85 50"
          fill="#90EE90"
          stroke="#3CB371"
          strokeWidth="2"
        />
        {/* Fillings - Tomato */}
        <circle cx="30" cy="55" r="4" fill="hsl(var(--destructive))" />
        <circle cx="50" cy="58" r="5" fill="hsl(var(--destructive))" />
        <circle cx="70" cy="55" r="4" fill="hsl(var(--destructive))" />
        {/* Eyes */}
        <circle cx="35" cy="70" r="3" fill="hsl(var(--primary-foreground))" />
        <circle cx="65" cy="70" r="3" fill="hsl(var(--primary-foreground))" />
      </g>
    </svg>
  );
}
