import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'eager',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-espresso via-dark-surface-container-high to-light-primary flex flex-col items-center justify-center p-6 text-center text-on-espresso"
      >
        <span className="material-symbols-outlined text-gold text-3xl mb-2" aria-hidden="true">
          style
        </span>
        <span className="font-headline text-title-md text-on-espresso line-clamp-2">
          {fallbackLabel || alt}
        </span>
        <span className="mt-1 font-mono text-label-sm uppercase tracking-widest text-gold">
          Radhe Leather Co. · Kanpur
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
