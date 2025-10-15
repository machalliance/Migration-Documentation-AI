import classes from './ProductCollectionHero.module.css';

import type { ReactNode } from 'react';

import { Grid, Stack, Text, Title, Typography } from '@mantine/core';

import { Image } from '../Image';

interface ProductCollectionHeroProps {
  copy: ReactNode;
  heading: ReactNode;
  media: {
    alt: string;
    src: string;
  };
}

export function ProductCollectionHero({
  copy,
  heading,
  media,
}: ProductCollectionHeroProps) {
  return (
    <Grid className={classes.hero} gutter="md">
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
          fit="contain"
          src={media.src}
        />
      </Grid.Col>
    </Grid>
  );
}
