import type {
  StoryblokComponentCollaboration,
  StoryblokComponentMarketingCategory,
  StoryblokComponentOrganization,
  StoryblokComponentProductDetailPage,
  StoryblokComponentSizeGuide,
} from '.storyblok/types/287348870586574/components';
import type { ISbStory, ISbStoryData } from '@storyblok/react';

export type * from '.storyblok/types/287348870586574/components';
export type * from '.storyblok/types/storyblok';

export type StoryblokComponentProductDetailPageData =
  StoryblokComponentProductDetailPageStory['data'] & {
    rels: StoryblokComponentProductDetailPageRel[];
  };
export type StoryblokComponentProductDetailPageRel = ISbStoryData<
  | StoryblokComponentCollaboration
  | StoryblokComponentMarketingCategory
  | StoryblokComponentOrganization
  | StoryblokComponentSizeGuide
>;

export type StoryblokComponentProductDetailPageRelComponentId =
  | StoryblokComponentCollaboration['component']
  | StoryblokComponentMarketingCategory['component']
  | StoryblokComponentOrganization['component']
  | StoryblokComponentSizeGuide['component'];

type StoryblokComponentProductDetailPageStory =
  ISbStory<StoryblokComponentProductDetailPage>;
