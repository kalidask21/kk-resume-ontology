import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  toneClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  toneClassName = 'from-[#16161C] to-[#0A0A0D]',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${toneClassName} p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`grid-${fallbackTitle.replace(/[^a-zA-Z0-9]/g, '-')}`}
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#F5B82E"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#grid-${fallbackTitle.replace(/[^a-zA-Z0-9]/g, '-')})`}
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between font-mono text-xs text-[#C9C9D2]">
          <span>KALIDASK.COM</span>
          <span>2026</span>
        </div>

        <div className="relative z-10 mt-auto">
          <p className="font-display text-2xl font-bold tracking-tight text-[#F4F4F6]">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1 text-sm text-[#C9C9D2]">{fallbackSubtitle}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
