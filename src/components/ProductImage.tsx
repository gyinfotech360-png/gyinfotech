import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  label: string;
  aspectClass?: string;
  className?: string;
  zoomCrop?: boolean | number;
}

/**
 * ProductImage renders every catalog photo or illustration with:
 * - Native lazy loading (loading="lazy")
 * - Consistent 4:3 (or 1:1 square) aspect ratio and object-cover center framing
 * - Optional centered zoom crop (e.g. 1.3x or 1.35x) to trim empty portrait margins while keeping hover zoom
 * - Smooth hover zoom when nested inside a `.group` card
 * - Automatic onError fallback showing a clean, styled placeholder with the item name
 */
export function ProductImage({
  src,
  alt,
  label,
  aspectClass = 'aspect-[4/3]',
  className = '',
  zoomCrop = false,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const zoomScale = typeof zoomCrop === 'number' ? zoomCrop : zoomCrop ? 1.35 : null;

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-slate-100 select-none ${className}`}
    >
      {!hasError && src ? (
        zoomScale ? (
          <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-105">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              style={{ transform: `scale(${zoomScale})` }}
              className="h-full w-full object-cover object-center"
            />
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
          />
        )
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-slate-50 to-[#FEF9C3]/40 p-5 text-center"
        >
          <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F4B]/10 text-[#0B1F4B]">
            <Package className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="font-display text-sm font-semibold text-[#0B1F4B] line-clamp-2">
            {label}
          </p>
          <p className="mt-1 text-xs text-slate-500">MSM Store Catalog</p>
        </div>
      )}
    </div>
  );
}
