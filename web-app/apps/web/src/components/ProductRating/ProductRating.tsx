import { Rating, type RatingProps } from '@mantine/core';

type ProductRatingProps = RatingProps;

export const ProductRating = ({
  color = 'primary.2',
  count = 5,
  fractions = 2,
  readOnly = true,
  value,
  ...otherProps
}: ProductRatingProps) => {
  return value ? (
    <Rating
      aria-label={`Rating: ${value.toString()} out of ${count.toString()} stars`}
      color={color}
      count={count}
      fractions={fractions}
      readOnly={readOnly}
      role="img"
      value={value}
      {...otherProps}
    />
  ) : null;
};
