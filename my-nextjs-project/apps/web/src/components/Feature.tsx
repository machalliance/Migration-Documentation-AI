import { storyblokEditable } from '@storyblok/react/rsc';

export const Feature = ({ blok }) => {
  return (
    <div className="feature" {...storyblokEditable(blok)}>
      <span>{blok.name}</span>
    </div>
  );
};
