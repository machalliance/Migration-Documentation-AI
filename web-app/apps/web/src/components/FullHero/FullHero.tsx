import classes from './FullHero.module.css';

import type { ReactElement } from 'react';

import {
  BackgroundImage,
  Box,
  Container,
  Overlay,
  Text,
  Title,
} from '@mantine/core';
import {
  type StoryblokRichTextNode,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

import type { StoryblokComponentFullHero } from '#types';

import { StoryblokRichTextWrapper } from '../StoryblokRichTextWrapper';

interface FullHeroProps {
  blok: ModifiedStoryblokComponentFullHero;
}

// TODO: Fix
interface ModifiedStoryblokComponentFullHero
  extends StoryblokComponentFullHero {
  copy?: StoryblokRichTextNode<ReactElement>;
  heading: StoryblokRichTextNode<ReactElement>;
}

export function FullHero({ blok }: FullHeroProps) {
  const { background, callToAction, copy, heading } = blok;

  return (
    <div
      className={classes.hero}
      style={{ backgroundImage: `url(${background.filename})` }}
    >
      <Overlay className={classes.overlay} zIndex={0} />
      <Container className={classes.container} size="md">
        <Title className={classes.heading}>
          <StoryblokRichTextWrapper doc={heading} />
        </Title>
        <Text className={classes.copy} component="div" size="xl">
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
