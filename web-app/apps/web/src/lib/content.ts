import type { ConsciaResponseComponentData } from '#types';

export const EMPTY_CONTENT = {
  cv: 0,
  links: [],
  rels: [],
  story:
    {} as ConsciaResponseComponentData['response']['content']['body']['story'],
};

export const PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS = [
  'collaboration.organizations',
  'product-detail-page.collaborations',
  'product-detail-page.marketing_categories',
  'product-detail-page.size_guide',
];
