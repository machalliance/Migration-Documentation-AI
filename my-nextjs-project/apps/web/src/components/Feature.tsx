import { Card, CardSection, Image, Text } from '@mantine/core';
import { storyblokEditable } from '@storyblok/react/rsc';

import type { StoryblokComponentFeature } from '#types';

interface FeatureProps {
  blok: StoryblokComponentFeature;
}

export function Feature({ blok }: FeatureProps) {
  const { name = '' } = blok;

  return (
    // @ts-expect-error: Argument of type 'StoryblokComponentPage' is not assignable to parameter of type 'SbBlokData'
    <Card className="feature" {...storyblokEditable(blok)} withBorder>
      {/* TODO: Replace with `Link` component. */}
      <CardSection className="background" component="a" href="#">
        <Image
          alt="Alternate Text"
          src={`https://placehold.co/600x600?text=${name}`}
        />
      </CardSection>
      <div className="content">
        <Text fw={700} size="lg" tt="uppercase">
          {name}
        </Text>
      </div>
    </Card>
  );
}
