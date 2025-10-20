import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  Product,
  ProductWithDefaultVariant,
  StoryblokComponentProductDetailPageRelComponentId,
} from '#types';

import {
  CONTENT_RELS_COMPONENT_IDS_MAP,
  EMPTY_CONTENT,
  transformContentRelsToMap,
} from './content';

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
  const hasErrors = !!errors.length;
  const isEmptyContent =
    Object.keys(data?.response.content.body ?? {}).length === 0 ||
    !data?.response.content.body;
  const isEmptyProduct =
    Object.keys(data?.response.product ?? {}).length === 0 ||
    !data?.response.product;

  const transformedData = {
    content: isEmptyContent ? EMPTY_CONTENT : data.response.content.body,
    product: isEmptyProduct ? EMPTY_PRODUCT : data.response.product,
  };

  const {
    content: { rels: contentRels, story: contentStory },
    product,
  } = transformedData;

  if (contentRels.length) {
    const contentRelsMap = transformContentRelsToMap(contentRels);
    const contentRelsComponentIds = Object.keys(
      contentRelsMap,
    ) as StoryblokComponentProductDetailPageRelComponentId[];

    contentRelsComponentIds.forEach((componentId) => {
      const resolvedComponentId = CONTENT_RELS_COMPONENT_IDS_MAP[componentId];

      contentStory.content[resolvedComponentId] = contentRelsMap[componentId];
    });
  }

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
