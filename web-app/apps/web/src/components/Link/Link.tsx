'use client';

import { Anchor, type AnchorProps, type ElementProps } from '@mantine/core';
import NextLink from 'next/link';

interface LinkProps extends AnchorProps, ElementProps<'a', keyof AnchorProps> {}

export function Link({ children, href, ...otherProps }: LinkProps) {
  return (
    <Anchor
      {...otherProps}
      renderRoot={(props) => <NextLink {...props} href={href} />}
    >
      {children}
    </Anchor>
  );
}
