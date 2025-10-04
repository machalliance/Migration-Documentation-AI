import { apiPlugin, storyblokInit } from '@storyblok/react/rsc';

import { Feature, Grid, Page, ProductDetailPage, Teaser } from '#components';

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.STORYBLOK_DELIVERY_API_TOKEN,
  apiOptions: {
    endpoint: process.env.STORYBLOK_API_BASE_URL
      ? `${new URL(process.env.STORYBLOK_API_BASE_URL).origin}/v2`
      : undefined,
    region: 'eu',
  },
  components: {
    feature: Feature,
    grid: Grid,
    page: Page,
    'product-detail-page': ProductDetailPage,
    // teaser: Teaser,
    teaser: ({ blok }) => null,
  },
  use: [apiPlugin],
});
