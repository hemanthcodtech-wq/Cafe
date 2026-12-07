import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function MagneticButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const btnRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enableMagnetic = isFinePointer && !prefersReduced;

  const handleMouseMove = (e) => {
    if (!enableMagnetic || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    btnRef.current.style.transform = `translate3d(${relX * 0.14}px, ${relY * 0.14}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const variantClasses = {
    primary:
      'bg-[#183D32] text-[#FFFFFF] hover:bg-[#102B23] border border-[#183D32]',
    gold:
      'bg-[#C6A15B] text-[#102B23] hover:bg-[#B38D47] border border-[#C6A15B]',
    dark:
      'bg-[#102B23] text-[#FAF7F0] hover:bg-[#2D5949] border border-[#102B23]',
    outline:
      'bg-transparent text-[#183D32] border border-[#183D32] hover:bg-[#183D32] hover:text-[#FFFFFF]',
    outlineLight:
      'bg-transparent text-[#FAF7F0] border border-[#FAF7F0]/45 hover:border-[#C6A15B] hover:bg-[#C6A15B]/15',
  };

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-nav text-sm font-semibold tracking-wide transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] ${
    variantClasses[variant] || variantClasses.primary
  } ${className}`;

  const motionProps = enableMagnetic
    ? { onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave }
    : {};

  if (to) {
    return (
      <Link ref={btnRef} to={to} className={baseClass} {...motionProps} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={btnRef} href={href} className={baseClass} {...motionProps} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      className={baseClass}
      {...motionProps}
      {...rest}
    >
      {children}
    </button>
  );
}
