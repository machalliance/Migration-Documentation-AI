import { ColorSwatch, Group, Stack, Text } from '@mantine/core';

export function ProductColor() {
  return (
    <Stack gap="xs">
      <Text fw={700} size="sm" tt="uppercase">
        Color
      </Text>
      <Group gap="xs">
        <ColorSwatch color="var(--mantine-color-blue-8)" component="button" />
        <ColorSwatch color="var(--mantine-color-violet-8)" component="button" />
        <ColorSwatch color="var(--mantine-color-green-8)" component="button" />
      </Group>
    </Stack>
  );
}
