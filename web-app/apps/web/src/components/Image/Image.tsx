import classes from './image.module.css';

import type { ImageProps as NextImageProps } from 'next/image';

import NextImage from 'next/image';

import { imgSrcIsStoryblok, parseStoryblokAssetSizeFromPath } from '#lib';

type ImageProps = NextImageProps;

export function Image({
  alt,
  fetchPriority = 'auto',
  fill,
  height,
  loading = 'lazy',
  sizes,
  src,
  style,
  width,
  ...otherProps
}: ImageProps) {
  let aspectRatio: string | undefined = undefined;

  let resolvedFill: boolean | undefined = fill;
  let resolvedHeight: number | undefined = undefined;
  let resolvedWidth: number | undefined = undefined;

  if (isMaybeStoryblokImage(src) && imgSrcIsStoryblok(src)) {
    const assetSize = parseStoryblokAssetSizeFromPath(src);

    if (assetSize) {
      aspectRatio = `${assetSize.width} / ${assetSize.height}`;
      resolvedHeight = height ? Number.parseInt(`${height}`) : assetSize.height;
      resolvedWidth = width ? Number.parseInt(`${width}`) : assetSize.width;
    }
  } else {
    resolvedHeight = height ? Number.parseInt(`${height}`) : undefined;
    resolvedWidth = width ? Number.parseInt(`${width}`) : undefined;

    resolvedFill =
      (resolvedFill ??
      (resolvedHeight === undefined && resolvedWidth === undefined))
        ? true
        : undefined;
  }

  return (
    <div className={classes.imageContainer}>
      <NextImage
        {...otherProps}
        alt={alt}
        fetchPriority={fetchPriority}
        fill={resolvedFill}
        height={resolvedHeight}
        loading={loading}
        sizes={sizes}
        src={src}
        style={{
          ...style,
          aspectRatio: aspectRatio ? `${aspectRatio}` : undefined,
        }}
        width={resolvedWidth}
      />
    </div>
  );
}

function isMaybeStoryblokImage(src: NextImageProps['src']): src is string {
  return typeof src === 'string';
}
