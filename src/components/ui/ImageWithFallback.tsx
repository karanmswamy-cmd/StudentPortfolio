import { useEffect, useState } from 'react';
import { resolvePublicPath } from '../../utils/assetPath';

interface ImageWithFallbackProps {
  src?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageWithFallback({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const resolvedFallback = resolvePublicPath(fallbackSrc);
  const resolvedSrc =
    src && src.trim().length > 0 ? resolvePublicPath(src) : resolvedFallback;

  const [imgSrc, setImgSrc] = useState<string>(resolvedSrc);

  useEffect(() => {
    setImgSrc(resolvedSrc);
  }, [resolvedSrc]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      onError={() => {
        if (imgSrc !== resolvedFallback) {
          setImgSrc(resolvedFallback);
        }
      }}
      className={className}
    />
  );
}
