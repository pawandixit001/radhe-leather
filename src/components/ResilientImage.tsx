import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  width = 960,
  height = 720,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  decoding = 'async',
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
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
