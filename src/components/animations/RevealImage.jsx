import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function RevealImage({
  children,
  className = '',
  variant = 'clip',
  delay = 0,
  parallax = false,
  cursorLabel,
}) {
  const wrapRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      if (!isDesktop) {
        // Lightweight fade on mobile for optimal performance
        gsap.from(el, {
          opacity: 0,
          y: 14,
          duration: 0.5,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
        return;
      }

      if (variant === 'clip') {
        gsap.fromTo(
          el,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.45, scale: 1.03 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      } else if (variant === 'fade-left') {
        gsap.from(el, {
          opacity: 0,
          x: -28,
          duration: 0.75,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      } else if (variant === 'fade-right') {
        gsap.from(el, {
          opacity: 0,
          x: 28,
          duration: 0.75,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      } else {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          scale: 0.97,
          duration: 0.7,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      }

      if (parallax) {
        gsap.to(el, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [prefersReduced, isDesktop, variant, delay, parallax]);

  return (
    <div
      ref={wrapRef}
      className={className}
      {...(cursorLabel ? { 'data-cursor': cursorLabel } : {})}
    >
      {children}
    </div>
  );
}
