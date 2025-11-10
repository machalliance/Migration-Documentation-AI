import type {
  StoryblokComponentCollaboration,
  StoryblokComponentMarketingCategory,
  StoryblokComponentOrganization,
  StoryblokComponentProductDetailPage,
  StoryblokComponentSizeGuide,
} from '.storyblok/types/287348870586574/components';
import type { ISbStory, ISbStoryData, SbBlokData } from '@storyblok/react';

export type * from '.storyblok/types/287348870586574/components';
export type * from '.storyblok/types/storyblok';

export type StoryblokComponentProductDetailPageStoryData =
  StoryblokComponentProductDetailPageStoryResponse['data'] & {
    rels: ISbStoryData<
      | StoryblokComponentCollaboration
      | StoryblokComponentMarketingCategory
      | StoryblokComponentOrganization
      | StoryblokComponentSizeGuide
    >[];
  };

export type StoryblokComponentProductDetailPageStoryResponse =
  ISbStory<StoryblokComponentProductDetailPage>;

// TODO: Make recursive?
// NOTE: Possibly related to https://github.com/storyblok/monoblok/issues/170
export type ToSbBlokData<T> = T extends unknown
  ? SbBlokData & T & { [index: string]: SbBlokKeyDataTypes }
  : never;
