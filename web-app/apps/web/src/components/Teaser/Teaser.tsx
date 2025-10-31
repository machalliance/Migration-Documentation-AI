import { storyblokEditable } from '@storyblok/react/rsc';

import type { StoryblokComponentTeaser } from '#types';

interface TeaserProps {
  blok: StoryblokComponentTeaser;
}

export function Teaser({ blok }: TeaserProps) {
  const { headline = '' } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <div className="teaser" {...storyblokEditable(blok)}>
      <h1>{headline}</h1>
    </div>
  );
}
