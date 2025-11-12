'use client';

import { Button, type ButtonProps } from '@mantine/core';
import NextLink, { type LinkProps as NextLinkProps } from 'next/link';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';

interface LinkButtonProps
  extends ButtonProps,
    Omit<ComponentPropsWithoutRef<'a'>, keyof ButtonProps>,
    Omit<NextLinkProps<unknown>, 'color' | 'href' | 'style'> {}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ children, href, ...otherProps }, ref) => {
    return (
      // @ts-expect-error: Type 'HTMLAnchorElement' is missing the following properties from type 'HTMLButtonElement': disabled, form, formAction, formEnctype, and 13 more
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
