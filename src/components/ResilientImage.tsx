import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'eco',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-verde-floresta/15 via-surface-container-low to-secondary-container text-verde-floresta p-4 ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-secondary/70" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="mt-2 font-label text-label-sm text-center text-cinza-grafite">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
