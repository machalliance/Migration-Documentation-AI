import type { Typography } from '@mantine/core';
import type { ComponentProps, ReactElement, ReactNode } from 'react';

import {
  type StoryblokRichTextNode,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';
import { reduce } from 'lodash-es';

import { StoryblokRichTextWrapper } from '#components';
import type { ToSbBlokData } from '#types';

interface RenderStoryblokBloksOptions<T> {
  bloks: ToSbBlokData<T>[];
}

interface RenderStoryblokRichTextFieldsOptions<T> {
  blok: ToSbBlokData<T>;
  fieldNames: (keyof T)[];
  typographyProps?: ComponentProps<typeof Typography>;
}

/**
 * Custom `fetch` wrapper that intercepts "GET" requests containing "cdn/stories/product/" in the URL
 * and returns the provided `body`, containing a Storyblok story to be resolved, as the response.
 * All other requests pass through normally.
 *
 * NOTE: See https://github.com/storyblok/monoblok/issues/127 and
 * https://github.com/storyblok/monoblok/issues/141 for related discussions.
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

/** Type predicate that determines whether a field in a Storyblok blok is a "richtext node". */
function isStoryblokRichTextField(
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

/** Render a list of Storyblok bloks. */
// TODO: Fix type
export function renderStoryblokBloks<T = unknown>({
  bloks,
}: RenderStoryblokBloksOptions<T>) {
  return bloks.map((nestedBlok) => (
    <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
  ));
}

/** Render a list of Storyblok rich text fields. */
// TODO: Fix type
export function renderStoryblokRichTextFields<T = unknown>({
  blok,
  fieldNames,
  typographyProps = {},
}: RenderStoryblokRichTextFieldsOptions<T>) {
  return reduce(
    fieldNames,
    (result, fieldName) => {
      const fieldValue = blok[fieldName];

      if (isStoryblokRichTextField(fieldValue)) {
        result[fieldName] = (
          <StoryblokRichTextWrapper {...typographyProps} doc={fieldValue} />
        );
      }

      return result;
    },
    {} as Record<keyof T, ReactNode>,
  );
}
