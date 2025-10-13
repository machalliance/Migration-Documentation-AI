import classes from './Header.module.css';

import { Text, UnstyledButton } from '@mantine/core';
import Link from 'next/link';

import type { NavItem } from './Header.interfaces';

interface HeaderMenuProps {
  items: NavItem[];
}

export function HeaderMenu({ items }: HeaderMenuProps) {
  return items.map((item) => (
    <UnstyledButton
      className={classes.subLink}
      component={Link}
      href={item.href}
      key={item.label}
    >
      <div>
        <Text fw={500} size="sm">
          {item.label}
        </Text>
      </div>
    </UnstyledButton>
  ));
}
