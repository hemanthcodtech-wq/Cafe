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
      'bg-[#C58D49] text-[#FFFFFF] hover:bg-[#b27b3a] shadow-sm hover:shadow-md border border-[#C58D49]',
    dark: 'bg-[#302018] text-[#FFF8EE] hover:bg-[#6F4E37] shadow-sm border border-[#302018]',
    outline:
      'bg-transparent text-[#302018] border border-[#6F4E37]/40 hover:border-[#C58D49] hover:bg-[#FAF5EB]',
    outlineLight:
      'bg-transparent text-[#FFF8EE] border border-[#FFF8EE]/45 hover:border-[#C58D49] hover:bg-[#FFF8EE]/10',
  };

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-nav text-sm font-semibold tracking-wide transition-all duration-300 ease-out active:scale-[0.98] ${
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
