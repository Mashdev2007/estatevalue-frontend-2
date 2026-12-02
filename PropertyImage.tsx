import { useState } from 'react';
import { Home } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function PropertyImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'EstateValue Residential Architecture',
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1B36] via-[#15315B] to-[#234B82] text-white/90 p-6 text-center ${className}`}
      >
        <Home className="h-8 w-8 mb-2 text-blue-200" aria-hidden="true" />
        <span className="font-display text-sm font-medium">{fallbackTitle}</span>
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
