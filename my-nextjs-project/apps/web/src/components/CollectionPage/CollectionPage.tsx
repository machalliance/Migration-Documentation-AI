import { Title } from '@mantine/core';
import {
  type SbBlokData,
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

interface CollectionPageProps {
  blok: SbBlokData;
}

export function CollectionPage({ blok }: CollectionPageProps) {
  const { intro, title } = blok;

  return (
    <div {...storyblokEditable(blok)}>
      <Title>{title}</Title>
      {intro?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}
