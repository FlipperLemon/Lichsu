import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#231B16] via-[#17120F] to-[#2B1915] text-[#D8C5A0] p-6 text-center overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 25%, rgba(180, 123, 43, 0.35), transparent 60%)',
          }}
        />
        <Shield className="w-8 h-8 mb-3 text-[#D4A34B]/80 stroke-[1.5]" />
        <p className="font-display text-base font-medium tracking-wide text-[#F3E9D7] max-w-xs">
          {title || alt}
        </p>
        <p className="mt-1 text-xs text-[#B8A992]">Tư liệu minh họa sử thi Tây Sơn</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1A1512] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`${imgClassName} transition-opacity duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
