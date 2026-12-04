import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function RevealText({
  as = 'h2',
  children,
  className = '',
  delay = 0,
  immediate = false,
  splitMode = 'words',
}) {
  const Tag = as;
  const elRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = elRef.current;
    if (!el || prefersReduced) return undefined;

    let splitInstance = null;
    const ctx = gsap.context(() => {
      try {
        splitInstance = new SplitText(el, {
          type: splitMode === 'lines' ? 'lines' : 'words',
        });
        const targets = splitMode === 'lines' ? splitInstance.lines : splitInstance.words;

        const animConfig = {
          opacity: 0,
          y: 20,
          duration: 0.65,
          stagger: 0.035,
          delay,
          ease: 'power3.out',
        };

        if (!immediate) {
          animConfig.scrollTrigger = {
            trigger: el,
            start: 'top 88%',
            once: true,
          };
        }

        gsap.from(targets, animConfig);
      } catch {
        // Fallback if SplitText cannot split custom nested markup
        gsap.from(el, {
          opacity: 0,
          y: 18,
          duration: 0.6,
          delay,
          ease: 'power3.out',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 88%',
                  once: true,
                },
              }),
        });
      }
    }, elRef);

    return () => {
      ctx.revert();
      splitInstance?.revert?.();
    };
  }, [prefersReduced, delay, immediate, splitMode]);

  return (
    <Tag ref={elRef} className={className}>
      {children}
    </Tag>
  );
}
