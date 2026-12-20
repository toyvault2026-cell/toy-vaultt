import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  compact?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  compact = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant text-center ${
          compact ? 'p-1.5' : 'p-4'
        } ${className}`}
      >
        <Package
          className={compact ? 'w-5 h-5 text-light-outline' : 'w-8 h-8 text-light-outline'}
          aria-hidden="true"
        />
        {!compact && (
          <span className="font-label text-label-sm line-clamp-2 max-w-[180px]">{alt}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
