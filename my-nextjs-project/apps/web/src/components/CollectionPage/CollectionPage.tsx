import { Title } from '@mantine/core';
import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

import type { StoryblokComponentCollectionPage } from '#types';

interface CollectionPageProps {
  blok: StoryblokComponentCollectionPage;
}

export function CollectionPage({ blok }: CollectionPageProps) {
  const { intro, title } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <div {...storyblokEditable(blok)}>
      <Title>{title}</Title>
      {intro.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}
