'use client';

import { Anchor, Button, Group, Stack, Text } from '@mantine/core';

interface ProductSizeProps {
  onSizeGuideClick?: () => void;
}

export function ProductSize({ onSizeGuideClick }: ProductSizeProps) {
  return (
    <Stack gap="xs">
      <Group justify="space-between">
        <Text fw={700} size="sm" span tt="uppercase">
          Size
        </Text>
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
        <Button variant="outline">XXL</Button>
      </Group>
    </Stack>
  );
}
