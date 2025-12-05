import type { CardProps } from '@mantine/core';
import type { ComponentProps } from 'react';

import { Card, CardSection, Text } from '@mantine/core';

import { Image } from '#components';

interface FeatureProps extends CardProps {
  media: ComponentProps<typeof Image>;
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
            style={{ objectFit: 'contain' }}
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
