import { ActionIcon, Button, Group } from '@mantine/core';
import { IconHeart } from '@tabler/icons-react';

export function ProductActions() {
  return (
    <Group gap="xs" wrap="nowrap">
      <Button fullWidth variant="filled">
        Add to Cart
      </Button>
      <ActionIcon
        aria-label="Save to Wishlist"
        size="input-sm"
        variant="outline"
      >
        <IconHeart />
      </ActionIcon>
    </Group>
  );
}
