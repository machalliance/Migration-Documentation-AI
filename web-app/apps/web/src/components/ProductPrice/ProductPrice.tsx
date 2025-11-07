import { NumberFormatter, type NumberFormatterProps } from '@mantine/core';

import type { Money } from '#types';

interface ProductPriceProps extends Omit<NumberFormatterProps, 'value'> {
  price?: Money;
}

// TODO: Support other currencies
export const ProductPrice = ({
  decimalScale,
  fixedDecimalScale = true,
  prefix,
  price,
  thousandSeparator = true,
  ...otherProps
}: ProductPriceProps) => {
  const resolvedDecimalScale = decimalScale ?? price?.precision ?? 2;
  const resolvedPrefix = prefix ?? price?.symbol ?? '$';

  return price ? (
    <NumberFormatter
      {...otherProps}
      decimalScale={resolvedDecimalScale}
      fixedDecimalScale={fixedDecimalScale}
      prefix={resolvedPrefix}
      thousandSeparator={thousandSeparator}
      value={price.amount}
    />
  ) : (
    'Price not available'
  );
};
