import type {
  ConsciaResponseComponentData,
  ConsciaResponseErrors,
  Product,
  ProductWithDefaultVariant,
  StoryblokComponentProductDetailPageRel,
  StoryblokComponentProductDetailPageRelComponentId,
} from '#types';

const CONTENT_RELS_COMPONENT_IDS_MAP = {
  collaboration: 'collaborations',
  marketing_category: 'marketing_categories',
  organization: 'organizations',
  size_guide: 'size_guide',
} as const;

// TODO: Refactor types
// TODO: Replace usage of `as`
const EMPTY_CONTENT_STORY =
  {} as ConsciaResponseComponentData['response']['content']['body']['story'];
const EMPTY_CONTENT = {
  cv: 0,
  links: [],
  rels: [],
  story: EMPTY_CONTENT_STORY,
};
const EMPTY_PRODUCT = {
  default_variant_id: '',
  extensions: {},
  variants: [],
} as unknown as Product;
const EMPTY_PRODUCT_VARIANT = {} as ProductWithDefaultVariant['defaultVariant'];

// TODO: Retrieve via API
const MERCHANDISING_TAGS_MAP = {
  new: 'New',
} as const;

type MerchandisingTag = keyof typeof MERCHANDISING_TAGS_MAP;

type ProductContentRelsMap = Record<
  StoryblokComponentProductDetailPageRelComponentId,
  StoryblokComponentProductDetailPageRel['content'][]
>;

type TransformProductOptions = {
  data: ConsciaResponseComponentData | null;
  errors: ConsciaResponseErrors;
};

export function resolveMerchandisingTags(
  merchandisingTags: (number | string)[] = [],
) {
  return merchandisingTags.map(
    // @ts-expect-error: Type 'string' is not assignable to type '"new"'
    (tag: MerchandisingTag) => MERCHANDISING_TAGS_MAP[tag],
  );
}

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

function transformContentRelsToMap(
  contentRels: StoryblokComponentProductDetailPageRel[],
) {
  return contentRels.reduce<ProductContentRelsMap>((result, rel) => {
    const componentId = rel.content.component;

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (!result[componentId]) {
      result[componentId] = [];
    }

    result[componentId].push(rel.content);

    return result;
  }, {} as ProductContentRelsMap);
}
