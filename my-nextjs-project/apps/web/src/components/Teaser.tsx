import { storyblokEditable } from '@storyblok/react/rsc';

export const Teaser = ({ blok }) => {
  return (
    <div className="teaser" {...storyblokEditable(blok)}>
      <h1>{blok.headline}</h1>
    </div>
  );
};
