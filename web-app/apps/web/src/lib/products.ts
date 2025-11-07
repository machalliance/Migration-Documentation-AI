import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  Product,
  ProductVariant,
} from '#types';

type TransformProductOptions = {
  data: ConsciaResponseComponentData | null;
  errors: ConsciaResponseErrors;
};

// TODO: Remove?
// @ts-expect-error: Type '{ default_variant_id: string; extensions: {}; variants: never[]; }' is missing the following properties from type 'Product': ...
const EMPTY_PRODUCT: Product = {
  default_variant_id: '',
  extensions: {},
  variants: [],
};

// TODO: Remove?
const EMPTY_PRODUCT_VARIANT: ProductVariant = {
  id: '',
  option_values: [],
  price: {
    amount: 0,
    currency: 'USD',
    precision: 2,
    symbol: '$',
  },
  sku: '',
};

export function transformResponse({
  data: rawData,
  errors,
}: TransformProductOptions) {
  if (!rawData?.response) {
    throw new Error('No response data found.');
  }

  // TODO: Handle errors
  const hasErrors = !!errors.length;

  const {
    content: { body: responseContentBody },
    product: responseProduct,
  } = rawData.response;

  const isEmptyContent = Object.keys(responseContentBody ?? {}).length === 0;
  const isEmptyProduct = Object.keys(responseProduct ?? {}).length === 0;

  const { content, product } = {
    content: isEmptyContent ? null : responseContentBody,
    product: isEmptyProduct ? null : responseProduct,
  };

  const productDefaultVariant =
    product?.variants.find(
      (variant) => variant.id === product.default_variant_id,
    ) ?? null;

  return {
    content,
    product,
    productDefaultVariant,
  };
}
