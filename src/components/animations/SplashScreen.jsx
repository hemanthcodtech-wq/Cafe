import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { businessData } from '../../data/businessData';

const SESSION_KEY = 'cummins_cafe_splash_seen';

export default function SplashScreen({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem(SESSION_KEY);
  });

  const containerRef = useRef(null);
  const cupPathRef = useRef(null);
  const saucerRef = useRef(null);
  const handleRef = useRef(null);
  const steamRef = useRef(null);
  const beansRef = useRef(null);
  const wordmarkRef = useRef(null);
  const taglineRef = useRef(null);
  const supportRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    window.sessionStorage.setItem(SESSION_KEY, '1');

    if (prefersReduced) {
      const timer = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 250);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const cupLen = cupPathRef.current?.getTotalLength?.() || 140;
      const handleLen = handleRef.current?.getTotalLength?.() || 40;
      const saucerLen = saucerRef.current?.getTotalLength?.() || 90;

      gsap.set(cupPathRef.current, { strokeDasharray: cupLen, strokeDashoffset: cupLen });
      gsap.set(handleRef.current, { strokeDasharray: handleLen, strokeDashoffset: handleLen });
      gsap.set(saucerRef.current, { strokeDasharray: saucerLen, strokeDashoffset: saucerLen });

      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      // Keep total duration cleanly under 2 seconds (~1.75s)
      tl.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' })
        .to(cupPathRef.current, { strokeDashoffset: 0, duration: 0.42, ease: 'power2.inOut' }, 0.1)
        .to(handleRef.current, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' }, 0.28)
        .to(saucerRef.current, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' }, 0.32)
        .fromTo(
          steamRef.current?.children || [],
          { opacity: 0, y: 8 },
          { opacity: 1, y: -4, stagger: 0.06, duration: 0.3, ease: 'power2.out' },
          0.35,
        )
        .fromTo(
          beansRef.current?.children || [],
          { opacity: 0, scale: 0.4, rotation: -20 },
          { opacity: 0.85, scale: 1, rotation: 0, stagger: 0.06, duration: 0.25, ease: 'back.out(1.7)' },
          0.42,
        )
        .fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' },
          0.48,
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' },
          0.62,
        )
        .fromTo(
          supportRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power2.out' },
          0.74,
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power2.inOut', transformOrigin: 'left center' },
          0.35,
        )
        .to(
          containerRef.current,
          { yPercent: -100, duration: 0.45, ease: 'power3.inOut' },
          1.32,
        );
    }, containerRef);

    return () => ctx.revert();
  }, [visible, prefersReduced, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Cummins Café"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8EE] px-6 text-center"
    >
      <div className="relative flex flex-col items-center">
        {/* Decorative coffee beans */}
        <div ref={beansRef} className="pointer-events-none absolute -inset-x-14 -top-2 flex justify-between">
          <svg width="22" height="22" viewBox="0 0 24 24" className="text-[#6F4E37]/65" fill="none">
            <ellipse cx="12" cy="12" rx="8" ry="10" transform="rotate(-24 12 12)" fill="currentColor" />
            <path d="M9 5c2 4 2 10 0 14" stroke="#FFF8EE" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" className="mt-6 text-[#C58D49]/75" fill="none">
            <ellipse cx="12" cy="12" rx="8" ry="10" transform="rotate(28 12 12)" fill="currentColor" />
            <path d="M10 5c2 4 2 10 0 14" stroke="#FFF8EE" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* SVG Coffee Cup with drawing outline & steam */}
        <svg
          width="92"
          height="92"
          viewBox="0 0 92 92"
          fill="none"
          aria-hidden="true"
          className="mb-4"
        >
          <g ref={steamRef} stroke="#C58D49" strokeWidth="2.4" strokeLinecap="round">
            <path d="M35 28c0-5 4-7 4-12" />
            <path d="M46 26c0-6 4-8 4-13" />
            <path d="M57 28c0-5 4-7 4-12" />
          </g>
          <path
            ref={cupPathRef}
            d="M25 36h40v18c0 11.046-8.954 20-20 20s-20-8.954-20-20V36z"
            stroke="#302018"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={handleRef}
            d="M65 41h6.5a6.5 6.5 0 0 1 0 13H65"
            stroke="#6F4E37"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={saucerRef}
            d="M19 79h52"
            stroke="#C58D49"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>

        <h1
          ref={wordmarkRef}
          className="font-display text-3xl font-bold tracking-tight text-[#302018] sm:text-4xl"
        >
          {businessData.name}
        </h1>
        <p
          ref={taglineRef}
          className="mt-2 font-nav text-xs font-semibold uppercase tracking-[0.28em] text-[#C58D49]"
        >
          {businessData.tagline}
        </p>
        <p ref={supportRef} className="mt-2 font-body text-xs text-[#78695D] sm:text-sm">
          {businessData.supportingTagline}
        </p>

        {/* Caramel loading line */}
        <div className="mt-6 h-[2.5px] w-48 overflow-hidden rounded-full bg-[#E8D8C4]">
          <div ref={progressRef} className="h-full w-full bg-[#C58D49]" />
        </div>
      </div>
    </div>
  );
}
