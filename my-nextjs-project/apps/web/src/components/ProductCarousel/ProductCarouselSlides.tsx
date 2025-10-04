import classes from './ProductCarousel.module.css';

import { Carousel, type CarouselProps } from '@mantine/carousel';
import clsx from 'clsx';
import { type ReactNode, useCallback } from 'react';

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
  const handleSelect = useCallback(onSlideChange, [onSlideChange]);

  return (
    <Carousel
      {...otherProps}
      classNames={{
        control: classes.control,
        controls: classes.controls,
        root: [classes.root, className].join(' '),
      }}
      onSlideChange={handleSelect}
    >
      {slides.map(({ content, isSelected }, index) => {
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
      })}
    </Carousel>
  );
}
