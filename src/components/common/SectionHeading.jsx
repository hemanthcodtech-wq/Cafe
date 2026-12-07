import RevealText from '../animations/RevealText';
import { WheatDivider } from './Illustrations';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
  editorial = false,
  showDivider = false,
  className = '',
}) {
  const isCenter = align === 'center';
  const titleColor = tone === 'light' ? 'text-[#FAF7F0]' : 'text-[#183D32]';
  const descColor = tone === 'light' ? 'text-[#A8B5A2]' : 'text-[#657068]';
  const eyebrowColor = tone === 'light' ? 'text-[#C6A15B]' : 'text-[#2D5949]';

  return (
    <div className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-2 font-nav text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <RevealText
        as="h2"
        className={`${
          editorial ? 'font-editorial font-semibold' : 'font-display font-bold'
        } tracking-tight leading-[1.12] ${titleColor}`}
        style={{ fontSize: 'clamp(1.9rem, 3.3vw, 2.95rem)' }}
      >
        {title}
      </RevealText>
      {showDivider && <WheatDivider className="mt-4" tone={tone} />}
      {description && (
        <p className={`mt-4 font-body text-base leading-relaxed sm:text-[17px] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
