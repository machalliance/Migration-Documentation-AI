import { Grid as MantineGrid, GridCol as MantineGridCol } from '@mantine/core';
import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

export const Grid = ({ blok }) => (
  <MantineGrid {...storyblokEditable(blok)}>
    {blok.columns.map((nestedBlok) => (
      <MantineGridCol key={nestedBlok._uid} span={{ base: 12, md: 4 }}>
        <StoryblokServerComponent blok={nestedBlok} />
      </MantineGridCol>
    ))}
  </MantineGrid>
);
