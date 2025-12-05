import classes from './SplitHero.module.css';

import type { ComponentProps, ReactNode } from 'react';

import { Grid, Stack, Text, Title, Typography } from '@mantine/core';

import { BREAKPOINTS } from '#lib';

import { Image } from '../Image';

interface SplitHeroProps
  extends Omit<ComponentProps<typeof Grid>, 'component'> {
  copy: ReactNode;
  heading: ReactNode;
  media: {
    alt: string;
    loading?: HTMLImageElement['loading'];
    src: string;
  };
}
const IMAGE_SIZES = `(max-width: ${BREAKPOINTS.md}px) 100vw, 50vw`;

export function SplitHero({
  copy,
  heading,
  media,
  ...otherProps
}: SplitHeroProps) {
  return (
    <Grid {...otherProps} className={classes.hero} gutter="md">
      <Grid.Col
        className={classes.content}
        order={{ base: 2, sm: 1 }}
        span={{ base: 12, md: 4 }}
      >
        <Stack gap="md">
          <Title className={classes.heading}>
            <Typography>{heading}</Typography>
          </Title>
          <Text className={classes.copy} component="div">
            {copy}
          </Text>
        </Stack>
      </Grid.Col>
      <Grid.Col
        className={classes.media}
        order={{ base: 1, sm: 2 }}
        span={{ base: 12, md: 8 }}
      >
        <Image
          alt={media.alt}
          className={classes.asset}
          fetchPriority="high"
          loading={media.loading ?? 'eager'}
          sizes={IMAGE_SIZES}
          src={media.src}
        />
      </Grid.Col>
    </Grid>
  );
}
