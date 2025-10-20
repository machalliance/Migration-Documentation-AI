import type {
  ConsciaResponseComponentData,
  StoryblokComponentProductDetailPageRel,
  StoryblokComponentProductDetailPageRelComponentId,
} from '#types';

export const CONTENT_RELS_COMPONENT_IDS_MAP = {
  collaboration: 'collaborations',
  marketing_category: 'marketing_categories',
  organization: 'organizations',
  size_guide: 'size_guide',
} as const;

// TODO: Refactor types
// TODO: Replace usage of `as`
const EMPTY_CONTENT_STORY =
  {} as ConsciaResponseComponentData['response']['content']['body']['story'];
export const EMPTY_CONTENT = {
  cv: 0,
  links: [],
  rels: [],
  story: EMPTY_CONTENT_STORY,
};

type ProductContentRelsMap = Record<
  StoryblokComponentProductDetailPageRelComponentId,
  StoryblokComponentProductDetailPageRel['content'][]
>;

export function transformContentRelsToMap(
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
