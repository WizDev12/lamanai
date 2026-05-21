/**
 * Migration utility to extract base Cloudinary URLs
 * This script helps convert URLs with hardcoded transformations to base URLs
 * that can be used with the getCloudinaryUrl() helper
 */

/**
 * Extracts base URL by removing transformation parameters
 */
function extractBaseUrl(url: string): string {
  if (!url.includes('cloudinary.com')) return url;
  
  // Pattern: /upload/TRANSFORMATIONS/v1234/filename.jpg
  // We want: /upload/v1234/filename.jpg
  
  const uploadIndex = url.indexOf('/upload/');
  if (uploadIndex === -1) return url;
  
  const afterUpload = url.substring(uploadIndex + 8); // After "/upload/"
  
  // Find the version number (v followed by digits)
  const versionMatch = afterUpload.match(/\/(v\d+\/.*)/);
  if (!versionMatch) return url;
  
  const beforeUpload = url.substring(0, uploadIndex + 8);
  return beforeUpload + versionMatch[1];
}

// Test cases
console.log('Test 1:', extractBaseUrl(
  'https://res.cloudinary.com/dbprf7diz/image/upload/f_auto,q_auto,w_800/v1765772494/GOPR0543_v86qvz.jpg?updated=2024'
));
// Expected: https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg?updated=2024

console.log('Test 2:', extractBaseUrl(
  'https://res.cloudinary.com/dbprf7diz/image/upload/f_auto,q_auto,w_1600/v1765772219/xunan01_ocragj.png?updated=2024'
));
// Expected: https://res.cloudinary.com/dbprf7diz/image/upload/v1765772219/xunan01_ocragj.png?updated=2024

export { extractBaseUrl };
