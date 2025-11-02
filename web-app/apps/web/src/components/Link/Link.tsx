'use client';

import { Anchor, type AnchorProps, type ElementProps } from '@mantine/core';
import NextLink, { type LinkProps as NextLinkProps } from 'next/link';

interface LinkProps
  extends ElementProps<'a', keyof AnchorProps>,
    Omit<NextLinkProps<any>, 'href' | 'style'>,
    Omit<AnchorProps, 'color'> {
  href: string;
}

export function Link({ children, href, ...otherProps }: LinkProps) {
  return (
    <Anchor {...otherProps} component={NextLink} href={href}>
      {children}
    </Anchor>
  );
}
