import classes from './Hero.module.css';

import { Box, Container, Overlay, Text, Title } from '@mantine/core';
import { StoryblokServerComponent } from '@storyblok/react/rsc';

import type { StoryblokComponentHero } from '#types';

import { StoryblokRichTextWrapper } from '../StoryblokRichTextWrapper';

interface HeroProps {
  blok: StoryblokComponentHero;
}

export function Hero({ blok }: HeroProps) {
  const { callToAction, copy, heading } = blok;

  return (
    <div className={classes.hero}>
      <Overlay className={classes.overlay} />
      <Container className={classes.container} size="md">
        <Title className={classes.heading}>
          <StoryblokRichTextWrapper doc={heading} />
        </Title>
        <Text className={classes.copy} component="div" mt="xl" size="xl">
          <StoryblokRichTextWrapper doc={copy} />
        </Text>

        <Box className={classes.callToAction} variant="gradient">
          {callToAction?.map((nestedBlok) => (
            <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
          ))}
        </Box>
      </Container>
    </div>
  );
}
