'use client';

import { Button, type ButtonProps } from '@mantine/core';
import NextLink, { type LinkProps as NextLinkProps } from 'next/link';
import { forwardRef } from 'react';

interface LinkButtonProps
  extends ButtonProps,
    Omit<React.ComponentPropsWithoutRef<'a'>, keyof ButtonProps>,
    Omit<NextLinkProps<unknown>, 'color' | 'href' | 'style'> {}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ children, href, ...otherProps }, ref) => {
    return (
      <Button
        {...otherProps}
        renderRoot={(props) => <NextLink {...props} href={href} ref={ref} />}
        type={undefined}
      >
        {children}
      </Button>
    );
  },
);
