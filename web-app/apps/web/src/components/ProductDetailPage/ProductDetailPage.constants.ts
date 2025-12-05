import { BREAKPOINTS } from '#lib';

// TODO: Generate from API response
export const BREADCRUMBS_ANCESTORS = [
  { href: '/', title: 'Home' },
  { href: '#', title: '[Collections]' },
  { href: '#', title: '[Special Collection]' },
];

// Map product image paths to CDN paths temporarily
// TODO: Update paths in API response
export const PRODUCT_IMAGES_MAP = {
  '/m/j/mj06-blue_alt1_1.jpg': '/1080x1340/1d806e5bfd/mj06-blue_alt1_1.jpg',
  '/m/j/mj06-blue_back_1.jpg': '/1274x1580/f42c42edaa/mj06-blue_back_1.jpg',
  '/m/j/mj06-blue_main_1.jpg': '/1274x1580/3d395c86e7/mj06-blue_main_1.jpg',
  '/m/j/mj06-green_main_1.jpg': '/1274x1580/f3181e31f2/mj06-green_main_1.jpg',
  '/m/j/mj06-purple_main_1.jpg': '/1274x1580/36474fad3d/mj06-purple_main_1.jpg',
  '/w/s/wsh12-green_alt1_1.jpg': '/1080x1340/7f7a93eb91/wsh12-green_alt1_1.jpg',
  '/w/s/wsh12-green_back_1.jpg': '/1080x1340/cee726032f/wsh12-green_back_1.jpg',
  '/w/s/wsh12-green_main_1.jpg': '/1080x1340/1e95bb3407/wsh12-green_main_1.jpg',
} as const;

// TODO: Support different sizes for thumbnails
export const PRODUCT_IMAGE_SIZES = `(max-width: ${BREAKPOINTS.md}px) 100vw, 25vw`;
