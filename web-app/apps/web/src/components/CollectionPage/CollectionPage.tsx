import { Grid, GridCol, Skeleton, Stack, Title } from '@mantine/core';
import { type ComponentProps, type ReactNode, Suspense } from 'react';

import { Loading } from '#components';

interface CollectionPageProps
  extends Omit<ComponentProps<typeof Stack>, 'title'> {
  intro: ReactNode;
  title: ReactNode;
}

const child = <Skeleton animate height={140} radius="sm" />;

export function CollectionPage({
  intro,
  title,
  ...otherProps
}: CollectionPageProps) {
  return (
    <Stack {...otherProps} gap="md">
      <Title>{title}</Title>
      <div className="dynamic-content">
        <Suspense fallback={<Loading />}>{intro}</Suspense>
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
