import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function CoffeeSteam({ className = '', tone = 'gold' }) {
  const svgRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !svgRef.current) return undefined;
    const paths = svgRef.current.querySelectorAll('path');
    const ctx = gsap.context(() => {
      paths.forEach((p, idx) => {
        gsap.fromTo(
          p,
          { y: 6, opacity: 0.2 },
          {
            y: -10,
            opacity: 0.8,
            duration: 1.8 + idx * 0.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: idx * 0.28,
          },
        );
      });
    }, svgRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const strokeColor =
    tone === 'light' ? '#FAF7F0' : tone === 'forest' ? '#183D32' : '#C6A15B';

  return (
    <svg
      ref={svgRef}
      width="56"
      height="48"
      viewBox="0 0 56 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 40c-2-7 4-11 2-18-1.5-5 2-9 4-14"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 42c-2-8 4-13 2-20-1.5-5 2-10 4-16"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M42 40c-2-7 4-11 2-18-1.5-5 2-9 4-14"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
