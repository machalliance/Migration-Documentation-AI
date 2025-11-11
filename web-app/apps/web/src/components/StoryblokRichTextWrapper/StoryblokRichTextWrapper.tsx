import type { ComponentProps } from 'react';

import { Typography } from '@mantine/core';
import { StoryblokServerRichText } from '@storyblok/react/rsc';

interface StoryblokRichTextWrapperProps
  extends ComponentProps<typeof Typography> {
  doc?: ComponentProps<typeof StoryblokServerRichText>['doc'];
}

/** Temporary wrapper to improve styling of Storyblok rich text. */
// TODO: Use resolvers and/or https://github.com/claus/storyblok-rich-text-react-renderer instead
export function StoryblokRichTextWrapper({
  doc,
  ...otherProps
}: StoryblokRichTextWrapperProps) {
  return doc ? (
    <Typography {...otherProps}>
      <StoryblokServerRichText doc={doc} />
    </Typography>
  ) : null;
}
