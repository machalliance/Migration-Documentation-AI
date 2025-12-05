import {
  type ISbStoriesParams,
  type ISbStoryData,
  StoryblokServerStory,
} from '@storyblok/react/rsc';
import { Suspense } from 'react';

import { Loading } from '#components';
import { getStoryblokApi } from '#lib';

interface StoryProps {
  slug: string;
}

export async function Story({ slug }: StoryProps) {
  // TODO: Remove usage of `as`
  const { data } = (await fetchStory(slug)) as {
    data: { story: ISbStoryData };
  };

  return (
    <Suspense fallback={<Loading />}>
      {/* TODO: Switch to `StoryblokStory` for live editing? */}
      <StoryblokServerStory story={data.story} />
    </Suspense>
  );
}

async function fetchStory(slug: string) {
  // NOTE: This is retrieving the _draft_ version of the story
  const sbParams: ISbStoriesParams = { version: 'draft' };
  const storyblokApi = getStoryblokApi();

  return storyblokApi.get(`cdn/stories/${slug}`, sbParams);
}
