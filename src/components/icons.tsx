import type { SVGProps } from 'react';

export const NovaTechLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="160"
    height="40"
    viewBox="0 0 160 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Laptop Icon */}
    <path d="M30.22,9.6H9.78A1.91,1.91,0,0,0,7.88,11.5V24.5a1.91,1.91,0,0,0,1.9,1.9H30.22a1.91,1.91,0,0,0,1.9-1.9V11.5A1.91,1.91,0,0,0,30.22,9.6ZM29,23.1H11V12.9H29Z" fill="currentColor"/>
    <path d="M34,27.6H6a1.1,1.1,0,0,0,0,2.2H34a1.1,1.1,0,0,0,0-2.2Z" fill="currentColor"/>
    
    {/* Swooshes */}
    <path d="M2,20 C2,10 40,10 38,20 S -2,30 2,20" stroke="currentColor" strokeWidth="3" fill="none" transform="translate(0 2) scale(1.1 1.2) rotate(-5 20 20)" />
    <path d="M2,20 C2,10 40,10 38,20 S -2,30 2,20" stroke="currentColor" strokeWidth="3" fill="none" transform="translate(3 -2) scale(1.0 1.1) rotate(10 20 20)" />
    
    {/* Text */}
    <text x="50" y="28" fontFamily="Poppins, sans-serif" fontSize="18" fontWeight="600" fill="currentColor">
      NOVA <tspan fill="hsl(var(--primary))">TECH</tspan>
    </text>
  </svg>
);
