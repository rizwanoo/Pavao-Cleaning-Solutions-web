import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  caption?: string;
}

export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  caption,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EAF7F0] ${containerClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#C9F0E1] via-[#EAF7F0] to-[#FAF9F4] text-[#174B3B]">
          <Sparkles className="w-8 h-8 mb-3 text-[#28775D]" aria-hidden="true" />
          <p className="text-sm font-medium max-w-xs">{alt}</p>
        </div>
      )}
      {caption && (
        <span className="sr-only">{caption}</span>
      )}
    </div>
  );
};
