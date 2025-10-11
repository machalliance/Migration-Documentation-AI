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
    <div {...storyblokEditable(blok)}>
      <Title>{title}</Title>
      {intro.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}
