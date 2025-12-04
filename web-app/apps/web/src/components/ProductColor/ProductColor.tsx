'use client';

import classes from './ProductColor.module.css';

import { ColorSwatch, Group, Stack, Text } from '@mantine/core';
import { IconPointFilled } from '@tabler/icons-react';
import { useState } from 'react';

export function ProductColor() {
  const [selectedColor, setSelectedColor] = useState<
    'blue' | 'green' | 'violet'
  >('blue');

  return (
    <Stack gap="xs">
      <Text fw={700} size="sm" tt="uppercase">
        Color
      </Text>
      <Group gap="xs">
        <ColorSwatch
          aria-label="Select Blue"
          className={classes.colorSwatch}
          color="var(--mantine-color-blue-8)"
          component="button"
          onClick={() => setSelectedColor('blue')}
        >
          {selectedColor === 'blue' && (
            <IconPointFilled color="var(--mantine-color-white)" size={18} />
          )}
        </ColorSwatch>
        <ColorSwatch
          aria-label="Select Violet"
          className={classes.colorSwatch}
          color="var(--mantine-color-violet-8)"
          component="button"
          onClick={() => setSelectedColor('violet')}
        >
          {selectedColor === 'violet' && (
            <IconPointFilled color="var(--mantine-color-white)" size={18} />
          )}
        </ColorSwatch>
        <ColorSwatch
          aria-label="Select Green"
          className={classes.colorSwatch}
          color="var(--mantine-color-green-8)"
          component="button"
          onClick={() => setSelectedColor('green')}
        >
          {selectedColor === 'green' && (
            <IconPointFilled color="var(--mantine-color-white)" size={18} />
          )}
        </ColorSwatch>
      </Group>
    </Stack>
  );
}
