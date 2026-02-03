// Pre-load all images from assets folder using Vite's glob import
const images = import.meta.glob('../assets/**/*.{png,jpg,jpeg,svg,gif,webp}', { eager: true });

/**
 * Get image URL from assets folder
 * @param {string} imagePath - Relative path from assets folder (e.g., "project2.webp" or "logo/icon.svg")
 * @returns {string} - Full image URL or empty string if not found
 */
export const getImageUrl = (imagePath) => {
  // Normalize the path
  const normalizedPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;

  // Construct the full expected path
  const fullPath = `../assets/${normalizedPath}`;

  // Try to find exact match first
  if (images[fullPath]) {
    return images[fullPath].default || images[fullPath];
  }

  console.warn(`Image not found: ${imagePath}`);
  return '';
};

/**
 * Get all available image paths
 * @returns {string[]} - Array of image paths
 */
export const getAllImagePaths = () => {
  return Object.keys(images).map(path => {
    // Extract just the filename or relative path from assets
    return path.replace('../assets/', '');
  });
};
