import { Title } from '@mantine/core';
import {
  type SbBlokData,
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

interface PageProps {
  blok: SbBlokData;
}

export function Page({ blok }: PageProps) {
  return (
    <div {...storyblokEditable(blok)}>
      <Title>{blok.title}</Title>
      {blok.body?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}
