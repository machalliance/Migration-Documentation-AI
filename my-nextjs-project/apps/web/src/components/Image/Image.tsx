import {
  Image as MantineImage,
  type ImageProps as MantineImageProps,
} from '@mantine/core';

interface ImageProps extends MantineImageProps {
  alt: string;
  src: string;
}

// TODO: Use `NextImage` as component>
export function Image({ alt, src, ...otherProps }: ImageProps) {
  return <MantineImage {...otherProps} alt={alt} src={src} />;
}
