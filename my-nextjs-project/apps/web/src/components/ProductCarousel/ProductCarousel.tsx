'use client';

import { Grid } from '@mantine/core';
import { type ReactNode, useCallback, useMemo, useState } from 'react';

import { ProductCarouselSlides } from './ProductCarouselSlides';

interface ProductCarouselProps {
  sizeAnnotation?: ReactNode;
  slides: ReactNode[];
}

export function ProductCarousel({
  sizeAnnotation,
  slides,
}: ProductCarouselProps) {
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

  return (
    <Grid id="product-carousel" overflow="hidden">
      <Grid.Col
        id="product-carousel-slides-thumbnails"
        span={{ base: 12, md: 3 }}
        visibleFrom="md"
      >
        <ProductCarouselSlides
          className="thumbnailsCarousel"
          controlSize={24}
          controlsOffset="md"
          emblaOptions={{ slidesToScroll: 3 }}
          height="100%"
          includeGapInSize={false}
          initialSlide={selectedIndex}
          onSlideChange={handleSelect}
          orientation="vertical"
          slideGap={0}
          slides={SLIDES}
          slideSize="20%"
        />
      </Grid.Col>
      <Grid.Col
        id="product-carousel-slides"
        span={{ base: 12, md: 9 }}
        style={{ position: 'relative' }}
      >
        <ProductCarouselSlides
          controlSize={36}
          controlsOffset="md"
          initialSlide={selectedIndex}
          onSlideChange={handleSelect}
          slideGap={0}
          slides={SLIDES}
          slideSize="100%"
          style={{ border: '1px solid var(--mantine-color-gray-3)' }}
        />
        {sizeAnnotation}
      </Grid.Col>
    </Grid>
  );
}
