import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function WheatDivider({ className = '', tone = 'dark' }) {
  const wrapRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReduced) return undefined;

    const lines = el.querySelectorAll('.divider-line');
    const paths = el.querySelectorAll('path, ellipse');

    const ctx = gsap.context(() => {
      gsap.from(lines, {
        scaleX: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
      gsap.from(paths, {
        opacity: 0,
        scale: 0.85,
        stagger: 0.04,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const stroke = tone === 'light' ? '#C6A15B' : '#183D32';
  const accent = '#C6A15B';
  const line = tone === 'light' ? 'rgba(198,161,91,0.35)' : '#DCE2D8';

  return (
    <div
      ref={wrapRef}
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className="divider-line h-px w-14 origin-right sm:w-24"
        style={{ backgroundColor: line }}
      />
      <svg width="56" height="24" viewBox="0 0 56 24" fill="none">
        <path d="M4 12h48" stroke={accent} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
        <path
          d="M22 12c-3-4-7-5-10-4 1 3 5 5 10 4ZM22 12c-3 4-7 5-10 4 1-3 5-5 10-4Z"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M34 12c3-4 7-5 10-4-1 3-5 5-10 4ZM34 12c3 4 7 5 10 4-1-3-5-5-10-4Z"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="12" r="2.2" fill={accent} />
      </svg>
      <span
        className="divider-line h-px w-14 origin-left sm:w-24"
        style={{ backgroundColor: line }}
      />
    </div>
  );
}

export function BotanicalSprig({ className = '' }) {
  return (
    <svg
      width="120"
      height="140"
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 130C34 92 60 52 104 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M44 86C26 84 18 70 22 56c14 2 24 14 22 30Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M58 64c16 4 28-4 32-18-14-4-28 4-32 18Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M74 44C62 34 62 18 72 8c12 8 14 24 2 36Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M36 102c18 6 34-2 40-16-16-4-32 4-40 16Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CoffeeBeanAccent({ className = '' }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="14" cy="14" rx="9" ry="11.5" transform="rotate(-25 14 14)" fill="currentColor" />
      <path
        d="M10.5 6.5c2.6 4.5 2.6 10.5 0 15"
        stroke="#FAF7F0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnWheat({ className = '' }) {
  return (
    <svg
      width="44"
      height="84"
      viewBox="0 0 44 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 80V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M22 20c-6-2-9-7-7-11 4 1 7 5 7 11ZM22 20c6-2 9-7 7-11-4 1-7 5-7 11Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M22 33c-7-2-10-8-8-12 5 1 8 6 8 12ZM22 33c7-2 10-8 8-12-5 1-8 6-8 12Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M22 46c-7-2-10-8-8-12 5 1 8 6 8 12ZM22 46c7-2 10-8 8-12-5 1-8 6-8 12Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M22 59c-6-2-9-7-7-11 4 1 7 5 7 11ZM22 59c6-2 9-7 7-11-4 1-7 5-7 11Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
