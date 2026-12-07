import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [onDarkSection, setOnDarkSection] = useState(false);
  const [visible, setVisible] = useState(false);

  const enabled = isFinePointer && !prefersReduced;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible((v) => (v ? v : true));

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const cursorTarget = e.target?.closest?.('[data-cursor]');
      const nextLabel = cursorTarget?.getAttribute('data-cursor') || '';
      setCursorLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      const darkTarget = e.target?.closest?.('[data-dark-section="true"]');
      const nextDark = Boolean(darkTarget);
      setOnDarkSection((prev) => (prev === nextDark ? prev : nextDark));
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[95] -mt-1.5 -ml-1.5 h-3 w-3 rounded-full transition-colors duration-200 ${
          onDarkSection ? 'bg-[#FAF7F0]' : 'bg-[#183D32]'
        }`}
        style={{ opacity: hasLabel ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[94] flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color,color] duration-200 ${
          hasLabel
            ? onDarkSection
              ? '-mt-9 -ml-9 h-18 w-18 border-[#C6A15B] bg-[#C6A15B] text-[#102B23] shadow-lg'
              : '-mt-9 -ml-9 h-18 w-18 border-[#C6A15B] bg-[#183D32] text-[#FAF7F0] shadow-lg'
            : onDarkSection
              ? '-mt-4.5 -ml-4.5 h-9 w-9 border-[#C6A15B] bg-transparent'
              : '-mt-4.5 -ml-4.5 h-9 w-9 border-[#C6A15B]/85 bg-transparent'
        }`}
      >
        {hasLabel && (
          <span className="font-nav text-[10px] font-bold tracking-[0.14em] uppercase">
            {cursorLabel}
          </span>
        )}
      </div>
    </>
  );
}
