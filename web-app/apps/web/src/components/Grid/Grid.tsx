import type { ComponentProps } from 'react';

import { Grid as MantineGrid, GridCol as MantineGridCol } from '@mantine/core';
import { StoryblokServerComponent } from '@storyblok/react/rsc';

import type { StoryblokComponentGrid } from '#types';

interface GridProps extends ComponentProps<typeof MantineGrid> {
  items: StoryblokComponentGrid['items'];
}

export function Grid({ items = [], ...otherProps }: GridProps) {
  return (
    <MantineGrid {...otherProps}>
      {items.map((nestedBlok) => (
        <MantineGridCol key={nestedBlok._uid} span={{ base: 12, md: 4 }}>
          <StoryblokServerComponent blok={nestedBlok} />
        </MantineGridCol>
      ))}
    </MantineGrid>
  );
}
