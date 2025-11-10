import {
  type ISbStoriesParams,
  StoryblokServerStory,
} from '@storyblok/react/rsc';
import { Suspense } from 'react';

import { Loading } from '#components';
import { getStoryblokApi } from '#lib';

interface StoryProps {
  slug: string;
}

export async function Story({ slug }: StoryProps) {
  const { data } = await fetchStory(slug);

  return (
    <Suspense fallback={<Loading />}>
      {/* TODO: Switch to `StoryblokStory` for live editing? */}
      <StoryblokServerStory story={data.story} />
    </Suspense>
  );
}

async function fetchStory(slug: string) {
  const sbParams: ISbStoriesParams = { version: 'draft' };
  const storyblokApi = getStoryblokApi();

  return storyblokApi.get(`cdn/stories/${slug}`, sbParams);
}
