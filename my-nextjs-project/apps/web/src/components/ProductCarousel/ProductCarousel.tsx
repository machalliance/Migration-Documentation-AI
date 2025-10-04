'use client';

import { Grid, useMantineTheme } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { type ReactNode, useCallback, useMemo, useState } from 'react';

import { ProductCarouselSlides } from './ProductCarouselSlides';

interface ProductCarouselProps {
  slides: ReactNode[];
}

export function ProductCarousel({ slides }: ProductCarouselProps) {
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSelect = useCallback(
    (index: number) => {
      setSelectedIndex(index);
    },
    [setSelectedIndex],
  );

  const SLIDES = useMemo(
    () =>
      slides.map((slide, index) => ({
        content: slide,
        isSelected: index === selectedIndex,
      })),
    [selectedIndex, slides],
  );

  const THUMBNAILS_ORIENTATION = isMobile ? 'horizontal' : 'vertical';

  return (
    <Grid>
      <Grid.Col span={{ base: 12, md: 3 }}>
        <ProductCarouselSlides
          className="thumbnailsCarousel"
          height="100%"
          initialSlide={selectedIndex}
          onSlideChange={handleSelect}
          orientation={THUMBNAILS_ORIENTATION}
          slideGap={{ base: 'sm', md: 'sm' }}
          slides={SLIDES}
          slideSize={{ base: '33.3333333333%', lg: '20%', md: '25%' }}
        />
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 9 }}>
        <ProductCarouselSlides
          initialSlide={selectedIndex}
          onSlideChange={handleSelect}
          slideGap={0}
          slides={SLIDES}
          slideSize={{ base: '100%' }}
        />
      </Grid.Col>
    </Grid>
  );
}
