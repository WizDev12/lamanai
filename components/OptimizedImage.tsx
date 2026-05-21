import { useState, useEffect, useRef } from 'react';
import { getCloudinaryUrl, type ImageSize } from '../utils/cloudinary';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  priority?: boolean; // For above-the-fold images
  objectFit?: 'cover' | 'contain';
  onLoad?: () => void;
  size?: ImageSize; // Automatically apply Cloudinary transformations
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  aspectRatio = '4/3',
  priority = false,
  objectFit = 'cover',
  onLoad,
  size, // New prop for automatic optimization
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority); // Priority images load immediately
  const imgRef = useRef<HTMLDivElement>(null);

  // Apply Cloudinary transformations if size is specified
  const optimizedSrc = size ? getCloudinaryUrl(src, size) : src;

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || !imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
      }
    );

    observer.observe(imgRef.current);

    return () => observer.disconnect();
  }, [priority]);

  const handleImageLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  return (
    <div
      ref={imgRef}
      className={`relative overflow-hidden ${className} mainImageCont`}
      style={{ }}
    >
      {/* Blur placeholder */}
      {!isLoaded && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            background: 'linear-gradient(135deg, #e0f2f1 0%, #f0fdf4 50%, #fff3e0 100%)',
          }}
        >
          {/* Shimmer effect */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
              animation: 'shimmer 2s infinite',
            }}
          />
        </div>
      )}

      {/* Actual image - only load when in view */}
      {isInView && (
        <img
          src={optimizedSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full h-full transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectFit }}
          onLoad={handleImageLoad}
        />
      )}

      {/* Add shimmer animation */}
      <style>{`
        @media(max-width: 768px){
          image-card{
            height: 450px !important;
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
