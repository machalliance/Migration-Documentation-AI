'use client';

import type { ReactNode } from 'react';

import {
  Anchor,
  Button,
  Flex,
  Group,
  Stack,
  Text,
  ThemeIcon,
  Tooltip,
} from '@mantine/core';
import { IconHelp } from '@tabler/icons-react';

interface ProductSizeProps {
  annotation?: ReactNode;
  onSizeGuideClick?: () => void;
}

export function ProductSize({
  annotation,
  onSizeGuideClick,
}: ProductSizeProps) {
  const Heading = (
    <Text fw={700} size="sm" span tt="uppercase">
      Size
    </Text>
  );

  const HeadingWithAnnotation = annotation ? (
    <>
      {Heading}{' '}
      <Tooltip label={annotation} multiline>
        <ThemeIcon color="gray" size="xs" variant="white">
          <IconHelp />
        </ThemeIcon>
      </Tooltip>
    </>
  ) : (
    Heading
  );

  return (
    <Stack gap="xs">
      <Group justify="space-between">
        <Flex align="center" gap={2}>
          {HeadingWithAnnotation}
        </Flex>
        <Anchor
          c="dimmed"
          onClick={onSizeGuideClick}
          size="sm"
          underline="not-hover"
        >
          <Text size="sm">Size Guide</Text>
        </Anchor>
      </Group>
      <Group gap="xs">
        <Button variant="outline">XS</Button>
        <Button variant="outline">S</Button>
        <Button variant="outline">M</Button>
        <Button variant="outline">L</Button>
        <Button variant="outline">XL</Button>
      </Group>
    </Stack>
  );
}
