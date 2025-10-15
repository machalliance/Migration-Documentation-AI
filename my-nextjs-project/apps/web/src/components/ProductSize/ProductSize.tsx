'use client';

import { Button, Group, Stack, Text, UnstyledButton } from '@mantine/core';

interface ProductSizeProps {
  onSizeGuideClick?: () => void;
}

export function ProductSize({ onSizeGuideClick }: ProductSizeProps) {
  return (
    <Stack gap={0}>
      <Group justify="space-between">
        <Text fw={700} size="sm" span tt="uppercase">
          Size
        </Text>
        <UnstyledButton c="dimmed" onClick={onSizeGuideClick} size="sm">
          Size Guide
        </UnstyledButton>
      </Group>
      <Group gap="xs">
        <Button color="black" variant="outline">
          XS
        </Button>
        <Button variant="outline">S</Button>
        <Button variant="outline">M</Button>
        <Button variant="outline">L</Button>
        <Button variant="outline">XL</Button>
        <Button variant="outline">XXL</Button>
      </Group>
    </Stack>
  );
}
