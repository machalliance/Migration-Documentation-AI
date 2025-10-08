import classes from './Hero.module.css';

import { Box, Container, Overlay, Text, Title } from '@mantine/core';
import {
  type SbBlokData,
  StoryblokRichText,
  type StoryblokRichTextProps,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';

interface HeroBlok extends SbBlokData {
  callToAction: SbBlokData[];
  copy: StoryblokRichTextProps['doc'];
  heading: StoryblokRichTextProps['doc'];
}

interface HeroProps {
  blok: HeroBlok;
}

export function Hero({ blok }: HeroProps) {
  const { callToAction, copy, heading } = blok;

  return (
    <div className={classes.hero}>
      <Overlay
        gradient="linear-gradient(180deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, .65) 40%)"
        opacity={1}
        zIndex={0}
      />
      <Container className={classes.container} size="md">
        <Title className={classes.heading}>
          <StoryblokRichText doc={heading} />
        </Title>
        <Text className={classes.copy} component="div" mt="xl" size="xl">
          <StoryblokRichText doc={copy} />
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
