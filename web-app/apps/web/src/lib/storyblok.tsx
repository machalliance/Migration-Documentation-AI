import type { ReactElement, ReactNode } from 'react';

import { StoryblokClient } from '@storyblok/js';
import {
  type ISbConfig,
  type ISbResult,
  type ISbStoriesParams,
  type SbBlokData,

  // StoryblokClient,
  storyblokEditable,
  storyblokInit,
  type StoryblokRichTextNode,
} from '@storyblok/react/rsc';
import { reduce } from 'lodash-es';

import {
  CollectionPage,
  Feature,
  FullHero,
  Grid,
  LinkButton,
  Page,
  SizeGuide,
  SplitHero,
  StoryblokRichTextWrapper,
} from '#components';
import type {
  StoryblokComponentGrid,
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
class StoryblokClientExtended extends StoryblokClient {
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

// TODO: Lazy-load components per https://github.com/storyblok/monoblok/blob/main/packages/react/README.md#efficiently-loading-storyblok-components-in-react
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
    fullHero: FullHero,
    grid: ({ blok }: { blok: StoryblokComponentGrid }) => {
      return <Grid {...storyblokEditable(blok)} items={blok.items} />;
    },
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
    size_guide: ({ blok }: { blok: StoryblokComponentSizeGuide }) => {
      const { chart, copy, footer } =
        renderStoryblokRichTextFields<StoryblokComponentSizeGuide>({
          blok,
          fieldNames: ['chart', 'copy', 'footer'],
        });

      return (
        <SizeGuide
          {...storyblokEditable(blok)}
          chart={chart}
          copy={copy}
          footer={footer}
        />
      );
    },
    splitHero: ({ blok }: { blok: StoryblokComponentSplitHero }) => {
      const { copy, heading } =
        renderStoryblokRichTextFields<StoryblokComponentSplitHero>({
          blok,
          fieldNames: ['copy', 'heading'],
        });
      const media = {
        alt: blok.media?.alt ?? '',
        src: blok.media?.filename,
      };

      return (
        <SplitHero
          {...storyblokEditable(blok)}
          copy={copy}
          heading={heading}
          media={media}
        />
      );
    },
  },
  customFallbackComponent: (props) => {
    // eslint-disable-next-line no-console
    console.warn('Missing component', props);

    return null;
  },
  enableFallbackComponent: true,
  use: [
    ({ apiOptions }: { apiOptions: ISbConfig }) => {
      const storyblokApi = new StoryblokClientExtended(apiOptions);

      return { storyblokApi };
    },
  ],
});

interface RenderStoryblokRichTextFieldsOptions<
  T = StoryblokComponentSplitHero,
> {
  blok: T;
  fieldNames: (keyof T)[];
}

/** Type predicate that determines whether a field in a Storyblok blok is a "richtext node". */
export function isRichTextField(
  value: unknown,
): value is StoryblokRichTextNode<ReactElement> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    'type' in value &&
    typeof value.type === 'string' &&
    value.type === 'doc'
  );
}

function renderStoryblokRichTextFields<T = StoryblokComponentSplitHero>({
  blok,
  fieldNames,
}: RenderStoryblokRichTextFieldsOptions<T>) {
  return reduce(
    fieldNames,
    (result, fieldName) => {
      const fieldValue = blok[fieldName];

      if (isRichTextField(fieldValue)) {
        result[fieldName] = <StoryblokRichTextWrapper doc={fieldValue} />;
      }

      return result;
    },
    {} as Record<keyof T, ReactNode>,
  );
}
