import { ColorSwatch, Group, Stack, Text } from '@mantine/core';

export function ProductColor() {
  return (
    <Stack gap={0}>
      <Text fw={700} size="sm" tt="uppercase">
        Color
      </Text>
      <Group gap="xs">
        <ColorSwatch color="var(--mantine-color-cyan-7)" component="button" />
        <ColorSwatch color="var(--mantine-color-grape-7)" component="button" />
        <ColorSwatch color="var(--mantine-color-orange-7)" component="button" />
      </Group>
    </Stack>
  );
}
