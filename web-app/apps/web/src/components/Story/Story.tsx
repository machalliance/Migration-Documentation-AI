import {
  type ISbStoriesParams,
  type ISbStoryData,
  StoryblokServerStory,
  StoryblokStory,
} from '@storyblok/react/rsc';
import { Suspense } from 'react';

import { Loading } from '#components';
import { getStoryblokApi } from '#lib';

interface StoryProps {
  slug: string;
}

const StoryblokStoryComponent =
  process.env.STORYBLOK_IS_PREVIEW === 'true'
    ? StoryblokStory
    : StoryblokServerStory;

export async function Story({ slug }: StoryProps) {
  // TODO: Remove usage of `as`
  const { data } = (await fetchStory(slug)) as {
    data: { story: ISbStoryData };
  };

  return (
    <Suspense fallback={<Loading />}>
      <StoryblokStoryComponent story={data.story} />
    </Suspense>
  );
}

async function fetchStory(slug: string) {
  const sbParams: ISbStoriesParams = {};
  const storyblokApi = getStoryblokApi();

  return storyblokApi.get(`cdn/stories/${slug}`, sbParams);
}
