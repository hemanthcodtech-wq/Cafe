import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function RevealImage({
  children,
  className = '',
  variant = 'clip',
  delay = 0,
  cursorLabel,
}) {
  const wrapRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      if (variant === 'clip') {
        gsap.fromTo(
          el,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.4, scale: 1.04 },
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
    }, wrapRef);

    return () => ctx.revert();
  }, [prefersReduced, variant, delay]);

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
