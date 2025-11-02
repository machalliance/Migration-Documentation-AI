import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  Product,
  ProductWithDefaultVariant,
} from '#types';

import { EMPTY_CONTENT } from './content';

type TransformProductOptions = {
  data: ConsciaResponseComponentData | null;
  errors: ConsciaResponseErrors;
};

const EMPTY_PRODUCT = {
  default_variant_id: '',
  extensions: {},
  variants: [],
} as unknown as Product;
const EMPTY_PRODUCT_VARIANT = {} as ProductWithDefaultVariant['defaultVariant'];

export function transformResponse({ data, errors }: TransformProductOptions) {
  const { content: rContent, product: rProduct } = data?.response ?? {};
  const rContentBody = rContent?.body;

  const hasErrors = !!errors.length;
  const isEmptyContent =
    Object.keys(rContentBody ?? {}).length === 0 || !rContentBody;
  const isEmptyProduct = Object.keys(rProduct ?? {}).length === 0 || !rProduct;

  const transformedData = {
    content: isEmptyContent ? EMPTY_CONTENT : rContentBody,
    product: isEmptyProduct ? EMPTY_PRODUCT : rProduct,
  };

  const { content: contentStoryData, product } = transformedData;

  const productDefaultVariant =
    product.variants.find(
      (variant) => variant.id === product.default_variant_id,
    ) ?? EMPTY_PRODUCT_VARIANT;

  // TODO: Handle errors
  return {
    content: !isEmptyContent ? contentStoryData : null,
    product: !isEmptyProduct ? product : EMPTY_PRODUCT,
    productDefaultVariant: productDefaultVariant,
  };
}
