import { Grid, GridCol, Skeleton, Stack, Title } from '@mantine/core';
import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';
import { Suspense } from 'react';

import type { StoryblokComponentCollectionPage } from '#types';
import { Loading } from '#components';

interface CollectionPageProps {
  blok: StoryblokComponentCollectionPage;
}

const child = <Skeleton animate height={140} radius="sm" />;

export function CollectionPage({ blok }: CollectionPageProps) {
  const { intro, title } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <Stack {...storyblokEditable(blok)} gap="md">
      <Title>{title}</Title>
      <div className="dynamic-content">
        <Suspense fallback={<Loading />}>
          {intro.map((nestedBlok) => (
            <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
          ))}
        </Suspense>
      </div>

      {/* NOTE: `Suspense` is used here, despite content not being async, to emulate best practice where products would be loaded. */}
      <div className="products-grid">
        <Suspense fallback={<Loading />}>
          <Grid>
            <GridCol span={{ base: 12, xs: 4 }}>{child}</GridCol>
            <GridCol span={{ base: 12, xs: 8 }}>{child}</GridCol>
            <GridCol span={{ base: 12, xs: 8 }}>{child}</GridCol>
            <GridCol span={{ base: 12, xs: 4 }}>{child}</GridCol>
            <GridCol span={{ base: 12, xs: 3 }}>{child}</GridCol>
            <GridCol span={{ base: 12, xs: 3 }}>{child}</GridCol>
            <GridCol span={{ base: 12, xs: 6 }}>{child}</GridCol>
          </Grid>
        </Suspense>
      </div>
    </Stack>
  );
}
