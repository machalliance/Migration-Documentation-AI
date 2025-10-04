import { Card, CardSection, Image, Text } from '@mantine/core';
import { type SbBlokData, storyblokEditable } from '@storyblok/react/rsc';

interface FeatureProps {
  blok: SbBlokData;
}

export function Feature({ blok }: FeatureProps) {
  return (
    <Card className="feature" {...storyblokEditable(blok)} withBorder>
      {/* TODO: Replace with `Link` component. */}
      <CardSection className="background" component="a" href="#">
        <Image
          alt="Alternate Text"
          src={`https://placehold.co/600x600?text=${blok.name}`}
        />
      </CardSection>
      <div className="content">
        <Text fw={700} size="lg" tt="uppercase">
          {blok.name}
        </Text>
      </div>
    </Card>
  );
}
