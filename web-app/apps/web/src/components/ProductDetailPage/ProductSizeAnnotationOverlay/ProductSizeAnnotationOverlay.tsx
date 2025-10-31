import classes from './ProductSizeAnnotationOverlay.module.css';

import { Box } from '@mantine/core';

interface ProductSizeAnnotationOverlayProps {
  sizeAnnotation?: string;
}
export function ProductSizeAnnotationOverlay({
  sizeAnnotation,
}: ProductSizeAnnotationOverlayProps) {
  return sizeAnnotation ? (
    <Box className={classes.root}>{sizeAnnotation}</Box>
  ) : null;
}
