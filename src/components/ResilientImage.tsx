import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-surface-container via-surface-container-high to-primary-fixed/40 dark:to-primary/20 flex flex-col items-center justify-center p-4 text-center select-none"
      >
        <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest/90 text-accent flex items-center justify-center shadow-sm mb-2 border border-outline-variant/20">
          <CakeSlice className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-serif text-sm font-semibold text-accent line-clamp-2 max-w-[14rem]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
