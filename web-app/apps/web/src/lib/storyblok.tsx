import {
  apiPlugin,
  type SbBlokData,
  storyblokInit,
} from '@storyblok/react/rsc';

import {
  CollectionPage,
  Feature,
  FullHero,
  Grid,
  LinkButton,
  Page,
  ProductDetailPage,
} from '#components';

interface LinkButtonBlok extends SbBlokData {
  href: string;
  label: string;
}

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_DELIVERY_API_TOKEN,
  apiOptions: {
    endpoint: process.env.NEXT_PUBLIC_STORYBLOK_API_BASE_URL
      ? `${new URL(process.env.NEXT_PUBLIC_STORYBLOK_API_BASE_URL).origin}/v2`
      : undefined,
    region: 'eu',
  },
  components: {
    'collection-page': CollectionPage,
    feature: Feature,
    fullhero: FullHero,
    grid: Grid,
    linkButton: ({
      blok: { href, label, ...otherProps },
    }: {
      blok: LinkButtonBlok;
    }) => (
      <LinkButton {...otherProps} href={href}>
        {label}
      </LinkButton>
    ),
    page: Page,
    'product-detail-page': ProductDetailPage,
    // teaser: Teaser,
    teaser: () => null,
  },
  use: [apiPlugin],
});
