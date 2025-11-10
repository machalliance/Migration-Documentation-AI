import classes from './FullHero.module.css';

import type { ReactNode } from 'react';

import { Box, Container, Overlay, Text, Title } from '@mantine/core';

interface FullHeroProps {
  background: {
    alt: string;
    src: string;
  };
  callToAction: ReactNode;
  copy: ReactNode;
  heading: ReactNode;
}

export function FullHero({
  background,
  callToAction,
  copy,
  heading,
  ...otherProps
}: FullHeroProps) {
  return (
    <div
      {...otherProps}
      className={classes.hero}
      style={{ backgroundImage: `url(${background.src})` }}
    >
      <Overlay className={classes.overlay} zIndex={0} />
      <Container className={classes.container} size="md">
        <Title className={classes.heading}>{heading}</Title>
        <Text className={classes.copy} component="div" size="xl">
          {copy}
        </Text>

        <Box className={classes.callToAction} variant="gradient">
          {callToAction}
        </Box>
      </Container>
    </div>
  );
}
