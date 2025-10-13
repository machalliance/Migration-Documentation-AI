import { storyblokEditable } from '@storyblok/react/rsc';

import type { StoryblokComponentTeaser } from '#types';

interface TeaserProps {
  blok: StoryblokComponentTeaser;
}

export function Teaser({ blok }: TeaserProps) {
  const { headline = '' } = blok;

  return (
    <div className="teaser" {...storyblokEditable(blok)}>
      <h1>{headline}</h1>
    </div>
  );
}
