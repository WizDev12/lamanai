/**
 * Cloudinary Image Optimization Utility
 * 
 * Dynamically generates optimized Cloudinary URLs with proper transformations
 * for different use cases (thumbnails, cards, heroes, full-size)
 * 
 * Benefits:
 * - Reduces bundle size by storing only base URLs
 * - Centralizes transformation logic
 * - Easy to adjust sizes globally
 * - Maintains image quality while optimizing performance
 */

export type ImageSize = 
  | 'thumbnail'  // 400px - Gallery grid thumbnails
  | 'card'       // 800px - Tour cards and listings
  | 'hero'       // 1600px - Hero sections and detail pages
  | 'full'       // 1200px - Full-size gallery popups
  | 'cover';     // Original - Cover images (no width limit)

const sizeMap: Record<ImageSize, number | null> = {
  thumbnail: 400,
  card: 800,
  hero: 1600,
  full: 1200,
  cover: null, // No width transformation for covers
};

/**
 * Generates an optimized Cloudinary URL with proper transformations
 * 
 * @param baseUrl - The base Cloudinary URL (with or without existing transformations)
 * @param size - The target image size
 * @returns Optimized Cloudinary URL with width, format, and quality transformations
 * 
 * @example
 * ```tsx
 * // From base URL
 * const thumbUrl = getCloudinaryUrl(
 *   'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg',
 *   'thumbnail'
 * );
 * // Returns: .../upload/w_400,f_auto,q_auto/v1765772494/GOPR0543_v86qvz.jpg
 * 
 * const heroUrl = getCloudinaryUrl(baseUrl, 'hero');
 * // Returns: .../upload/w_1600,f_auto,q_auto/v1765772494/GOPR0543_v86qvz.jpg
 * ```
 */
export function getCloudinaryUrl(baseUrl: string, size: ImageSize): string {
  if (!baseUrl || !baseUrl.includes('cloudinary.com')) {
    // If not a Cloudinary URL, return as-is (fallback for external images)
    return baseUrl;
  }

  const width = sizeMap[size];
  
  // Build transformation string
  // f_auto = automatic format (WebP for modern browsers, JPG for others)
  // q_auto = automatic quality optimization
  const transformations = width 
    ? `w_${width},f_auto,q_auto`
    : 'f_auto,q_auto';

  // Check if URL already has transformations
  if (baseUrl.includes('/upload/')) {
    // Remove existing transformations and replace with new ones
    const [beforeUpload, afterUpload] = baseUrl.split('/upload/');
    
    // Remove any existing transformation parameters (everything before v1234567890/)
    const versionMatch = afterUpload.match(/\/(v\d+\/.*)/);
    const pathAfterTransformations = versionMatch ? versionMatch[1] : afterUpload;
    
    return `${beforeUpload}/upload/${transformations}/${pathAfterTransformations}`;
  }

  // If no /upload/ found, return original (shouldn't happen with valid Cloudinary URLs)
  return baseUrl;
}

/**
 * Extracts the base Cloudinary URL without transformations
 * Useful for cleaning up existing URLs before migration
 * 
 * @param cloudinaryUrl - Full Cloudinary URL with or without transformations
 * @returns Clean base URL without transformation parameters
 * 
 * @example
 * ```tsx
 * const baseUrl = getBaseCloudinaryUrl(
 *   'https://res.cloudinary.com/dbprf7diz/image/upload/w_800,f_auto,q_auto/v1765772494/image.jpg'
 * );
 * // Returns: https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/image.jpg
 * ```
 */
export function getBaseCloudinaryUrl(cloudinaryUrl: string): string {
  if (!cloudinaryUrl || !cloudinaryUrl.includes('cloudinary.com')) {
    return cloudinaryUrl;
  }

  if (cloudinaryUrl.includes('/upload/')) {
    const [beforeUpload, afterUpload] = cloudinaryUrl.split('/upload/');
    
    // Extract just the version and path (remove transformations)
    const versionMatch = afterUpload.match(/\/(v\d+\/.*?)(\?|$)/);
    if (versionMatch) {
      const cleanPath = versionMatch[1];
      // Preserve query params if they exist
      const queryParams = cloudinaryUrl.includes('?') ? cloudinaryUrl.split('?')[1] : '';
      return `${beforeUpload}/upload/${cleanPath}${queryParams ? '?' + queryParams : ''}`;
    }
  }

  return cloudinaryUrl;
}

/**
 * Validates if a URL is a valid Cloudinary URL
 */
export function isCloudinaryUrl(url: string): boolean {
  return url.includes('cloudinary.com') && url.includes('/upload/');
}
