import { Title } from '@mantine/core';
import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

import type { StoryblokComponentPage } from '#types';

interface PageProps {
  blok: StoryblokComponentPage;
}

export function Page({ blok }: PageProps) {
  const { body = [], title = '' } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <div {...storyblokEditable(blok)}>
      <Title>{title}</Title>
      {body.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}
