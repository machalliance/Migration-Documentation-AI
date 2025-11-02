import {
  type ISbResult,
  type ISbStoriesParams,
  type SbBlokData,
  storyblokInit,
  StoryblokServerRichText,
} from '@storyblok/react/rsc';
import { type ISbConfig, Storyblok } from 'storyblok-js-client';

import {
  CollectionPage,
  Feature,
  FullHero,
  Grid,
  LinkButton,
  Page,
  SizeGuide,
  SplitHero,
} from '#components';
import type {
  StoryblokComponentSizeGuide,
  StoryblokComponentSplitHero,
} from '#types';

import { PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS } from './content';

interface LinkButtonBlok extends SbBlokData {
  href: string;
  label: string;
}

/**
 * Extend `Storyblok` with `resolveStoryRelationsFromApiResponse` to resolve relations in provided API response data. Currently,
 * `Storyblok` only supports resolving relations after _it_ retrieves the data from the Storyblok API.
 *
 * TODO: Fix
 * */
class StoryblokExtended extends Storyblok {
  constructor(config: ISbConfig, pEndpoint?: string) {
    super(config, pEndpoint);
  }

  /** Given an API response, resolve the relations in the response data. */
  async resolveStoryRelationsFromApiResponse(result: ISbResult): Promise<void> {
    // Generate a `resolveId` as is done in super's `cacheResponse`

    // @ts-expect-error: Class field 'resolveCounter' defined by the parent class is not accessible in the child class via super
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const currentCounter = super.resolveCounter || 0;
    const newCounter = (currentCounter + 1) % 1000;

    // @ts-expect-error: Class field 'resolveCounter' defined by the parent class is not accessible in the child class via super
    super.resolveCounter = newCounter;

    const params: ISbStoriesParams = {
      resolve_links: 'story',
      resolve_relations: PRODUCT_DETAIL_PAGE_CONTENT_RELATIONS.join(','),
    };
    const resolveId = `${newCounter}`;

    // Call super's `resolveStories`
    // @ts-expect-error: Class field 'resolveStories' defined by the parent class is not accessible in the child class via super
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    await super.resolveStories(result.data, params, resolveId);
  }
}

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_DELIVERY_API_TOKEN,
  apiOptions: {
    endpoint: process.env.NEXT_PUBLIC_STORYBLOK_API_BASE_URL
      ? `${new URL(process.env.NEXT_PUBLIC_STORYBLOK_API_BASE_URL).origin}/v2`
      : undefined,
    region: 'eu',
    resolveNestedRelations: true,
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
    'product-detail-page': () => null,
    size_guide: ({
      chart: chartRichText,
      copy: copyRichText,
      footer: footerRichText,
      ...otherProps
    }: StoryblokComponentSizeGuide) => {
      const chart = <StoryblokServerRichText doc={chartRichText} />;
      const copy = <StoryblokServerRichText doc={copyRichText} />;
      const footer = <StoryblokServerRichText doc={footerRichText} />;

      return (
        <SizeGuide {...otherProps} chart={chart} copy={copy} footer={footer} />
      );
    },
    splitHero: ({
      copy: copyRichText,
      heading: headingRichText,
      media: mediaAsset,
      ...otherProps
    }: StoryblokComponentSplitHero) => {
      const copy = copyRichText ? (
        <StoryblokServerRichText doc={copyRichText} />
      ) : undefined;
      const heading = <StoryblokServerRichText doc={headingRichText} />;
      const media = {
        alt: mediaAsset?.alt ?? '',
        src: mediaAsset?.filename,
      };

      return (
        <SplitHero
          {...otherProps}
          copy={copy}
          heading={heading}
          media={media}
        />
      );
    },
    teaser: () => null,
  },
  customFallbackComponent: (props) => {
    // eslint-disable-next-line no-console
    console.warn('Missing component', props);

    return null;
  },
  enableFallbackComponent: true,
  use: [
    ({ apiOptions }: { apiOptions: ISbConfig }) => {
      const storyblokApi = new StoryblokExtended(apiOptions);

      return { storyblokApi };
    },
  ],
});
