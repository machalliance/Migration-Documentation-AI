import { Card, CardSection, Image, Text } from '@mantine/core';
import { storyblokEditable } from '@storyblok/react/rsc';

import type { StoryblokComponentFeature } from '#types';

interface FeatureProps {
  blok: StoryblokComponentFeature;
}

export function Feature({ blok }: FeatureProps) {
  const { media, name = '' } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <Card className="feature" {...storyblokEditable(blok)} withBorder>
      {/* TODO: Replace with `Link` component. */}
      {media?.filename ? (
        <CardSection className="background" component="a" href="#">
          <Image
            alt={media.alt || `Alternate text for "${name}"`}
            src={media.filename}
          />
        </CardSection>
      ) : null}
      <div className="content">
        <Text fw={700} size="lg" tt="uppercase">
          {name}
        </Text>
      </div>
    </Card>
  );
}
