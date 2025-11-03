import {
  type ISbStoriesParams,
  StoryblokServerStory,
} from '@storyblok/react/rsc';

import { getStoryblokApi } from '#lib';

interface StoryProps {
  customProps?: Record<string, unknown>;
  slug: string;
}

export async function Story({ customProps = {}, slug }: StoryProps) {
  try {
    const { data } = await fetchData(slug);

    return (
      <>
        {data.story && (
          <StoryblokServerStory customProps={customProps} story={data.story} />
        )}
      </>
    );
  } catch (error) {
    return <div>Error fetching story</div>;
  }
}

async function fetchData(slug: string) {
  const sbParams: ISbStoriesParams = { version: 'draft' };
  const storyblokApi = getStoryblokApi();

  return storyblokApi.get(`cdn/stories/${slug}`, sbParams);
}
