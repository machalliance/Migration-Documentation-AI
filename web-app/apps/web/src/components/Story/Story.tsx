import {
  type ISbStoriesParams,
  StoryblokServerStory,
} from '@storyblok/react/rsc';
import { Suspense } from 'react';

import { Loading } from '#components';
import { getStoryblokApi } from '#lib';

interface StoryProps {
  customProps?: Record<string, unknown>;
  slug: string;
}

export async function Story({ customProps = {}, slug }: StoryProps) {
  const { data } = await fetchStory(slug);

  return (
    <Suspense fallback={<Loading />}>
      {/* TODO: Switch to `StoryblokStory` for live editing? */}
      <StoryblokServerStory customProps={customProps} story={data.story} />
    </Suspense>
  );
}

async function fetchStory(slug: string) {
  const sbParams: ISbStoriesParams = { version: 'draft' };
  const storyblokApi = getStoryblokApi();

  return storyblokApi.get(`cdn/stories/${slug}`, sbParams);
}
