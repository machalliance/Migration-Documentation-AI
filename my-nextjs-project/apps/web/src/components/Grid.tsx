import { Grid as MantineGrid, GridCol as MantineGridCol } from '@mantine/core';
import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

import type { StoryblokComponentGrid } from '#types';

interface GridProps {
  blok: StoryblokComponentGrid;
}

export const Grid = ({ blok }: GridProps) => {
  const { columns = [] } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <MantineGrid {...storyblokEditable(blok)}>
      {columns.map((nestedBlok) => (
        <MantineGridCol key={nestedBlok._uid} span={{ base: 12, md: 4 }}>
          <StoryblokServerComponent blok={nestedBlok} />
        </MantineGridCol>
      ))}
    </MantineGrid>
  );
};
