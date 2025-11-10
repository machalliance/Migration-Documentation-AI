import type { CardProps } from '@mantine/core';

import { Card, CardSection, Image, Text } from '@mantine/core';

interface FeatureProps extends CardProps {
  media: {
    alt: string;
    src: string;
  };
  name: string;
}

export function Feature({ media, name, ...otherProps }: FeatureProps) {
  return (
    <Card {...otherProps} className="feature" withBorder>
      {/* TODO: Replace with `Link` component */}
      {media?.src ? (
        <CardSection className="background" component="a" href="#">
          <Image
            alt={media.alt || `Alternate text for "${name}"`}
            src={media.src}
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
