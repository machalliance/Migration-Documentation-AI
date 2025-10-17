import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  Product,
  ProductWithDefaultVariant,
} from '#types';

// TODO: Refactor types
// TODO: Replace usage of `as`
const EMPTY_CONTENT_STORY =
  {} as ConsciaResponseComponentData['response']['content']['body']['story'];
const EMPTY_CONTENT = {
  body: {
    story: EMPTY_CONTENT_STORY,
  },
  cookies: {},
  headers: {},
} as ConsciaResponseComponentData['response']['content'];
const EMPTY_PRODUCT = {
  default_variant_id: '',
  extensions: {},
  variants: [],
} as unknown as Product;
const EMPTY_PRODUCT_VARIANT = {} as ProductWithDefaultVariant['defaultVariant'];

type TransformProductOptions = {
  data: ConsciaResponseComponentData | null;
  errors: ConsciaResponseErrors;
};

export function transformResponse({ data, errors }: TransformProductOptions) {
  const hasErrors = !!errors.length;
  const isEmptyContent =
    Object.keys(data?.response.content ?? {}).length === 0 ||
    !data?.response.content;
  const isEmptyProduct =
    Object.keys(data?.response.product ?? {}).length === 0 ||
    !data?.response.product;

  const transformedData = {
    content: isEmptyContent ? EMPTY_CONTENT : data.response.content,
    product: isEmptyProduct ? EMPTY_PRODUCT : data.response.product,
  };

  const {
    content: {
      body: { story: contentStory },
    },
    product,
  } = transformedData;

  // TODO: Handle errors
  return {
    content: !isEmptyContent ? contentStory : null,
    product: !isEmptyProduct
      ? {
          ...product,
          defaultVariant:
            product.variants.find(
              (variant) => variant.id === product.default_variant_id,
            ) ?? EMPTY_PRODUCT_VARIANT,
          name: contentStory.name || product.name,
        }
      : null,
  };
}
