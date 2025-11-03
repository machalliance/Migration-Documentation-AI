import { CDN_BASE_URL } from '#constants';

interface StoryblokImageLoaderOptions {
  fit?: boolean;
  height?: number;
  quality?: number;
  smartCrop?: boolean;
  src: string;
  width?: number;
}

export default function storyblokImageLoader({
  fit,
  height,
  quality,
  smartCrop,
  src,
  width,
}: StoryblokImageLoaderOptions) {
  const filters = [];
  const segments = [];

  if (fit) {
    segments.push('fit-in');
  }

  if (height && width) {
    segments.push(`${width.toString()}x${height.toString()}`);

    filters.push(`no_upscale()`);
  } else if (height) {
    segments.push(`0x${height.toString()}`);

    filters.push(`no_upscale()`);
  } else if (width) {
    segments.push(`${width.toString()}x0`);

    filters.push(`no_upscale()`);
  }

  if ((height || width) && smartCrop) {
    segments.push(`smart`);
  }

  if (quality) {
    filters.push(`quality(${quality.toString()})`);
  }

  const combinedFilters = `filters:${filters.join(':')}`;
  const combinedSegments = `m/${segments.join('/')}`;
  const combinedTransformations = [combinedSegments, combinedFilters].join('/');

  const assetPath = combinedTransformations
    ? `${src}/${combinedTransformations}`
    : src;

  return new URL(`${CDN_BASE_URL}/${assetPath}`).href;
}
