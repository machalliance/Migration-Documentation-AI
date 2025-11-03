import { Grid as MantineGrid, GridCol as MantineGridCol } from '@mantine/core';
import { StoryblokServerComponent } from '@storyblok/react/rsc';

import type { StoryblokComponentGrid } from '#types';

interface GridProps {
  items: StoryblokComponentGrid['items'];
}

export const Grid = ({ items = [], ...otherProps }: GridProps) => {
  return (
    <MantineGrid {...otherProps}>
      {items.map((nestedBlok) => (
        <MantineGridCol key={nestedBlok._uid} span={{ base: 12, md: 4 }}>
          <StoryblokServerComponent blok={nestedBlok} />
        </MantineGridCol>
      ))}
    </MantineGrid>
  );
};
