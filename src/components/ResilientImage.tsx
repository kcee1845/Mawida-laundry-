import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  eager?: boolean;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  eager = false,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[#D5DDE3] dark:border-[#243746] bg-gradient-to-br from-[#172D3A] via-[#087C94] to-[#2476A6] text-white flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-8 h-8 mb-3 text-[#8FD3E8]" aria-hidden="true" />
        <p className="font-semibold text-base max-w-xs">{caption || alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-xl border border-[#D5DDE3] dark:border-[#243746] bg-[#E6EEF3] dark:bg-[#0E1821] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
