import { filter, map } from 'lodash-es';

import type { StoryblokComponentProductDetailPageStoryData } from '#types';

type MerchandisingTag = keyof typeof MERCHANDISING_TAGS_MAP;

// TODO: Retrieve via API
const MERCHANDISING_TAGS_MAP = {
  new: 'New',
} as const;

/** Given a product's content, simplify it's structure and "assert" the content's types.*/
export function destructureProductContent(
  productContent: StoryblokComponentProductDetailPageStoryData['story'],
) {
  return {
    collaborations: map(
      filter(
        productContent?.content.collaborations,
        (collaboration) => typeof collaboration !== 'string',
      ),
      (collaboration) => collaboration.content,
    ),
    marketing_categories: map(
      filter(
        productContent?.content.marketing_categories ?? [],
        (category) => typeof category !== 'string',
      ),
      (category) => category.content,
    ),
    merchandising_tags: productContent?.content.merchandising_tags,
    name: productContent?.content.name,
    size_annotation: productContent?.content.size_annotation,
    size_guide:
      typeof productContent?.content.size_guide !== 'string'
        ? productContent?.content.size_guide.content
        : undefined,
  };
}

/** Given a list of merchandising tags, return a list of their human-readable names. */
export function resolveMerchandisingTags(
  merchandisingTags: MerchandisingTag[] = [],
) {
  return merchandisingTags.map(
    (tag: MerchandisingTag) => MERCHANDISING_TAGS_MAP[tag],
  );
}
