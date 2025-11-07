import type { StoryblokComponentProductDetailPageStoryData } from '#types';

// TODO: Remove?
export const EMPTY_CONTENT: StoryblokComponentProductDetailPageStoryData = {
  cv: 0,
  links: [],
  rels: [],
  // @ts-expect-error: Type '{}' is missing the following properties from type 'ISbStoryData<StoryblokComponentProductDetailPage>': ...
  story: {},
};

export const PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS = [
  'collaboration.organizations',
  'product-detail-page.collaborations',
  'product-detail-page.marketing_categories',
  'product-detail-page.size_guide',
];
