'use client';

import {
  createTheme,
  type MantineColorsTuple,
  virtualColor,
} from '@mantine/core';

const GRAYSCALE: MantineColorsTuple = [
  '#f5f5f5',
  '#e7e7e7',
  '#cdcdcd',
  '#b2b2b2',
  '#9a9a9a',
  '#8b8b8b',
  '#848484',
  '#717171',
  '#656565',
  '#333333',
];

const PALE_RED: MantineColorsTuple = [
  '#ffeaf3',
  '#fcd4e1',
  '#f4a7bf',
  '#ec779c',
  '#e64f7e',
  '#e3366c',
  '#e22862',
  '#c91a52',
  '#b41148',
  '#9f003e',
];

export const theme = createTheme({
  colors: {
    accent: virtualColor({ dark: 'paleRed', light: 'paleRed', name: 'accent' }),
    grayscale: GRAYSCALE,
    paleRed: PALE_RED,
    primary: virtualColor({ dark: 'dark', light: 'dark', name: 'primary' }),
  },
  primaryColor: 'dark',
});
