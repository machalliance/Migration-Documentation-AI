import type { ReactElement, ReactNode } from 'react';

import { apiPlugin } from '@storyblok/js';
import {
  type SbBlokData,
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

interface LinkButtonBlok extends SbBlokData {
  href: string;
  label: string;
}

/**
 * Custom `fetch` wrapper that intercepts "GET" requests containing "cdn/stories/product/" in the URL
 * and returns the provided `body`, containing a Storyblok story to be resolved, as the response.
 * All other requests pass through normally.
 */
export async function fetchWithStoryInterceptor(
  input: RequestInfo | URL,
  init?: RequestInit,
) {
  // NOTE: `body` is not a valid field in `RequestInit` for "GET" requests
  const { body, ...otherInitParams } = init ?? {};

  const req = new Request(input, otherInitParams);

  const method = req.method ?? 'GET';
  const url = req.url;

  if (method.toUpperCase() === 'GET' && url.includes('cdn/stories/product/')) {
    return new Response(body, {
      headers: {
        'Content-Type': 'text/json',
      },
      status: 200,
      statusText: 'OK',
    });
  }

  return fetch(input, init);
}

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
  use: [apiPlugin],
});

interface RenderStoryblokRichTextFieldsOptions<
  T = StoryblokComponentSplitHero,
> {
  blok: T;
  fieldNames: (keyof T)[];
}

/** Type predicate that determines whether a field in a Storyblok blok is a "richtext node". */
function isRichTextField(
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
