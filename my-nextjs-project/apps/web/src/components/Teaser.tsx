import { type SbBlokData, storyblokEditable } from '@storyblok/react/rsc';

interface TeaserProps {
  blok: SbBlokData;
}

export function Teaser({ blok }: TeaserProps) {
  return (
    <div className="teaser" {...storyblokEditable(blok)}>
      <h1>{blok.headline}</h1>
    </div>
  );
}
