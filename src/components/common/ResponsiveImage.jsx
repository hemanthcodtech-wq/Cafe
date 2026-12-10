export default function ResponsiveImage({
  image,
  alt,
  className = '',
  imgClassName = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  eager = false,
  fetchPriority,
}) {
  if (!image) return null;

  const resolvedAlt = alt || image.alt || 'Cummins Corner Café dish';

  return (
    <picture className={`block h-full w-full ${className}`}>
      {image.avif && <source type="image/avif" srcSet={image.avif} sizes={sizes} />}
      {image.webp1200 && (
        <source
          type="image/webp"
          srcSet={`${image.webp640 || image.webp1200} 640w, ${image.webp1200} 1200w`}
          sizes={sizes}
        />
      )}
      <img
        src={image.webp1200 || image.webp640}
        alt={resolvedAlt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        {...(fetchPriority ? { fetchPriority } : {})}
        className={`block h-full w-full object-cover ${imgClassName}`}
      />
    </picture>
  );
}
