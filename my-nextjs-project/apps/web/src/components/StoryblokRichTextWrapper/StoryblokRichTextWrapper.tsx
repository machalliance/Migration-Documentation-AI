import type { ComponentProps } from 'react';

import { Typography } from '@mantine/core';
import { StoryblokServerRichText } from '@storyblok/react/rsc';

interface StoryblokRichTextWrapperProps {
  doc?: ComponentProps<typeof StoryblokServerRichText>['doc'];
}

/** Temporary wrapper to improve styling of Storyblok rich text. */
// TODO: Use resolvers instead
export function StoryblokRichTextWrapper({
  doc,
}: StoryblokRichTextWrapperProps) {
  return doc ? (
    <Typography>
      <StoryblokServerRichText doc={doc} />
    </Typography>
  ) : null;
}
