import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EFECE6] dark:bg-[#1A1D21] ${containerClassName}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${className} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#EFECE6] to-[#E2DFD7] dark:from-[#1A1D21] dark:to-[#131518]">
          <Code2
            className="w-7 h-7 text-[#57534E] dark:text-[#A3A09A]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-sm font-medium text-[#141413] dark:text-[#F2F1EC]">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
}
