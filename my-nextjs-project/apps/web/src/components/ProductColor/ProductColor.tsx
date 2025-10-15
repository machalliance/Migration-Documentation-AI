import { ColorSwatch, Group, Stack, Text } from '@mantine/core';

export function ProductColor() {
  return (
    <Stack gap={0}>
      <Text fw={700} size="sm" tt="uppercase">
        Color
      </Text>
      <Group gap="xs">
        <ColorSwatch color="#009790" component="button" />
        <ColorSwatch color="rgba(234, 22, 174, 0.5)" component="button" />
        <ColorSwatch color="var(--mantine-color-orange-5)" component="button" />
      </Group>
    </Stack>
  );
}
