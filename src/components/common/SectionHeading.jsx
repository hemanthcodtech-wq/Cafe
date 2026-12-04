import RevealText from '../animations/RevealText';
import { WheatDivider } from './Illustrations';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
  showDivider = false,
  className = '',
}) {
  const isCenter = align === 'center';
  const titleColor = tone === 'light' ? 'text-[#FFF8EE]' : 'text-[#302018]';
  const descColor = tone === 'light' ? 'text-[#E8D8C4]' : 'text-[#78695D]';
  const eyebrowColor = tone === 'light' ? 'text-[#C58D49]' : 'text-[#6F4E37]';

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
        className={`font-display font-bold tracking-tight leading-[1.14] ${titleColor}`}
        style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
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
