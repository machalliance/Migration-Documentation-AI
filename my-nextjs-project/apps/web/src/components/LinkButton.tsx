import { Button, type ButtonProps, type ElementProps } from '@mantine/core';
import NextLink, { type LinkProps as NextLinkProps } from 'next/link';

interface LinkButtonProps
  extends ElementProps<'a', keyof ButtonProps>,
    Omit<ButtonProps, 'color'>,
    Omit<NextLinkProps<any>, 'href' | 'style'> {
  href: string;
}

export function LinkButton({ children, href, ...otherProps }: LinkButtonProps) {
  return (
    <Button {...otherProps} component={NextLink} href={href}>
      {children}
    </Button>
  );
}
