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
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const contentRef = useRef(null);
  const botanicalLeftRef = useRef(null);
  const botanicalRightRef = useRef(null);
  const cupPathRef = useRef(null);
  const saucerRef = useRef(null);
  const handleRef = useRef(null);
  const steamRef = useRef(null);
  const logoMaskRef = useRef(null);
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
      }, 220);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const prepStroke = (el) => {
        if (!el) return;
        const len = el.getTotalLength?.() || 120;
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      };

      prepStroke(cupPathRef.current);
      prepStroke(handleRef.current);
      prepStroke(saucerRef.current);

      [botanicalLeftRef.current, botanicalRightRef.current].forEach((group) => {
        group?.querySelectorAll?.('path').forEach((p) => prepStroke(p));
      });

      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      // Complete sequence under 2 seconds (~1.82s)
      tl.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.16, ease: 'power2.out' },
      )
        .to(
          [
            ...(botanicalLeftRef.current?.querySelectorAll('path') || []),
            ...(botanicalRightRef.current?.querySelectorAll('path') || []),
          ],
          { strokeDashoffset: 0, stagger: 0.04, duration: 0.45, ease: 'power2.out' },
          0.08,
        )
        .to(cupPathRef.current, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.inOut' }, 0.12)
        .to(handleRef.current, { strokeDashoffset: 0, duration: 0.22, ease: 'power2.out' }, 0.28)
        .to(saucerRef.current, { strokeDashoffset: 0, duration: 0.22, ease: 'power2.out' }, 0.3)
        .fromTo(
          steamRef.current?.children || [],
          { opacity: 0, y: 8 },
          { opacity: 0.9, y: -4, stagger: 0.05, duration: 0.28, ease: 'power2.out' },
          0.34,
        )
        .fromTo(
          logoMaskRef.current,
          { clipPath: 'inset(0 50% 0 50%)' },
          { clipPath: 'inset(0 0% 0 0%)', duration: 0.36, ease: 'power3.out' },
          0.42,
        )
        .fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 12, letterSpacing: '0.18em' },
          { opacity: 1, y: 0, letterSpacing: '0.06em', duration: 0.36, ease: 'power3.out' },
          0.48,
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          0.66,
        )
        .fromTo(
          supportRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: 'power2.out' },
          0.78,
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.92, ease: 'power2.inOut', transformOrigin: 'left center' },
          0.25,
        )
        .to(
          contentRef.current,
          { opacity: 0, scale: 0.96, duration: 0.2, ease: 'power2.in' },
          1.22,
        )
        .to(
          leftCurtainRef.current,
          { xPercent: -100, duration: 0.46, ease: 'power3.inOut' },
          1.34,
        )
        .to(
          rightCurtainRef.current,
          { xPercent: 100, duration: 0.46, ease: 'power3.inOut' },
          1.34,
        );
    }, containerRef);

    return () => ctx.revert();
  }, [visible, prefersReduced, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Cummins Corner Café"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Split Dark Forest Green Curtain Panels */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/2 border-r border-[#C6A15B]/25 bg-[#102B23]"
      />
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-1/2 border-l border-[#C6A15B]/25 bg-[#102B23]"
      />

      {/* Centered Animated Botanical & Coffee Cup Identity */}
      <div ref={contentRef} className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Antique Gold Botanical Left & Right Sprigs */}
        <svg
          ref={botanicalLeftRef}
          width="90"
          height="100"
          viewBox="0 0 90 100"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -left-16 text-[#C6A15B]/75 sm:-left-24"
        >
          <path d="M76 86C52 62 34 38 14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M48 54c-12 2-20-6-18-18 12 0 20 8 18 18Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M36 38c10-6 20-2 22 10-10 4-20-2-22-10Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>

        <svg
          ref={botanicalRightRef}
          width="90"
          height="100"
          viewBox="0 0 90 100"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -right-16 text-[#C6A15B]/75 sm:-right-24"
        >
          <path d="M14 86C38 62 56 38 76 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M42 54c12 2 20-6 18-18-12 0-20 8-18 18Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M54 38c-10-6-20-2-22 10 10 4 20-2 22-10Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>

        {/* Gold Coffee Cup Outline & Steam */}
        <svg
          width="92"
          height="92"
          viewBox="0 0 92 92"
          fill="none"
          aria-hidden="true"
          className="mb-4"
        >
          <g ref={steamRef} stroke="#A8B5A2" strokeWidth="2" strokeLinecap="round">
            <path d="M35 28c0-5 4-7 4-12" />
            <path d="M46 26c0-6 4-8 4-13" />
            <path d="M57 28c0-5 4-7 4-12" />
          </g>
          <path
            ref={cupPathRef}
            d="M25 36h40v18c0 11.046-8.954 20-20 20s-20-8.954-20-20V36z"
            stroke="#C6A15B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={handleRef}
            d="M65 41h6.5a6.5 6.5 0 0 1 0 13H65"
            stroke="#C6A15B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={saucerRef}
            d="M19 79h52"
            stroke="#FAF7F0"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Masked Logo & Wordmark */}
        <div ref={logoMaskRef} className="overflow-hidden">
          <span className="inline-block rounded-full border border-[#C6A15B]/45 bg-[#183D32] px-4 py-1 font-nav text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C6A15B]">
            Eyre Peninsula • Est. Country Hospitality
          </span>
        </div>

        <h1
          ref={wordmarkRef}
          className="mt-3 font-display text-3xl font-bold text-[#FAF7F0] sm:text-5xl"
        >
          {businessData.name}
        </h1>
        <p
          ref={taglineRef}
          className="mt-2.5 font-nav text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B]"
        >
          {businessData.tagline}
        </p>
        <p ref={supportRef} className="mt-2 font-body text-xs text-[#A8B5A2] sm:text-sm">
          {businessData.supportingTagline}
        </p>

        {/* Thin Antique Gold Loading Bar */}
        <div className="mt-6 h-[2px] w-52 overflow-hidden rounded-full bg-[#FAF7F0]/15">
          <div ref={progressRef} className="h-full w-full bg-[#C6A15B]" />
        </div>
      </div>
    </div>
  );
}
