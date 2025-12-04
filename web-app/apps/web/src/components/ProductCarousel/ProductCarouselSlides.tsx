'use client';

import '@mantine/carousel/styles.css';

import classes from './ProductCarousel.module.css';

import { Carousel, type CarouselProps } from '@mantine/carousel';
import clsx from 'clsx';
import { type ReactNode, useCallback, useMemo } from 'react';

interface ProductCarouselSlidesProps extends CarouselProps {
  slides: {
    content: ReactNode;
    isSelected: boolean;
  }[];
}

export function ProductCarouselSlides({
  className = '',
  onSlideChange = () => {},
  slides,
  ...otherProps
}: ProductCarouselSlidesProps) {
  const handleSelect = useCallback(
    (index: number) => onSlideChange(index),
    [onSlideChange],
  );

  const rootClassnames = [classes.root, className].join(' ');

  const SLIDES = useMemo(
    () =>
      slides.map(({ content, isSelected }, index) => {
        const classNames = clsx({
          selectedSlide: isSelected,
        });

        return (
          <Carousel.Slide
            className={classNames}
            key={index}
            onClick={() => {
              handleSelect(index);
            }}
          >
            {content}
          </Carousel.Slide>
        );
      }),
    [slides, handleSelect],
  );

  return (
    <Carousel
      {...otherProps}
      classNames={{
        control: classes.control,
        controls: classes.controls,
        root: rootClassnames,
      }}
      nextControlProps={{
        'aria-label': 'Next Slide',
      }}
      onSlideChange={handleSelect}
      previousControlProps={{
        'aria-label': 'Previous Slide',
      }}
    >
      {SLIDES}
    </Carousel>
  );
}
