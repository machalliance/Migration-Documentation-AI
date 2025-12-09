import { apiPlugin } from '@storyblok/js';
import { storyblokInit } from '@storyblok/react/rsc';

import { STORYBLOK_COMPONENTS_MAP } from './storyblok.components';
import { fetchWithStoryInterceptor } from './storyblok.helpers';

const STORY_SETTINGS =
  process.env.STORYBLOK_IS_PREVIEW === 'true'
    ? ({
        isBridgeEnabled: true,
        storyVersion: 'draft',
      } as const)
    : ({
        isBridgeEnabled: false,
        storyVersion: 'published',
      } as const);

// TODO: Lazy-load components per https://github.com/storyblok/monoblok/blob/main/packages/react/README.md#efficiently-loading-storyblok-components-in-react
export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_DELIVERY_API_TOKEN,
  apiOptions: {
    endpoint: process.env.NEXT_PUBLIC_STORYBLOK_API_BASE_URL
      ? `${new URL(process.env.NEXT_PUBLIC_STORYBLOK_API_BASE_URL).origin}/v2`
      : undefined,
    fetch: fetchWithStoryInterceptor,
    region: 'eu',
    resolveNestedRelations: true,
    version: STORY_SETTINGS.storyVersion,
  },
  bridge: STORY_SETTINGS.isBridgeEnabled,
  components: STORYBLOK_COMPONENTS_MAP,
  customFallbackComponent: (props) => {
    // eslint-disable-next-line no-console
    console.warn('Missing component', props);

    return null;
  },
  enableFallbackComponent: true,
  use: [apiPlugin],
});
