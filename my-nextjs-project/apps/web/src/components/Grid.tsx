import { Grid as MantineGrid, GridCol as MantineGridCol } from '@mantine/core';
import {
  type SbBlokData,
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

interface GridProps {
  blok: SbBlokData;
}

export const Grid = ({ blok }: GridProps) => (
  <MantineGrid {...storyblokEditable(blok)}>
    {blok.columns?.map((nestedBlok) => (
      <MantineGridCol key={nestedBlok._uid} span={{ base: 12, md: 4 }}>
        <StoryblokServerComponent blok={nestedBlok} />
      </MantineGridCol>
    ))}
  </MantineGrid>
);
