import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg width="150" height="24" viewBox="0 0 150 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <text x="0" y="18" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="bold" letterSpacing="-0.5">
      transpro
      <tspan fill="hsl(var(--primary))">360</tspan>
    </text>
  </svg>
);
