import type { ReactNode } from 'react';

import {
  Menu as MantineMenu,
  type MenuProps as MantineMenuProps,
} from '@mantine/core';

import type { NavItem } from './Header.interfaces';

interface HeaderMenuProps extends MantineMenuProps {
  items: NavItem[];
  label: ReactNode;
}

export function HeaderMenu({
  items,
  label,
  trigger = 'click-hover',
  ...otherProps
}: HeaderMenuProps) {
  const MenuItems = items.map((item) => (
    <MantineMenu.Item key={item.label}>{item.label}</MantineMenu.Item>
  ));
  const MenuTargetLabel = <div>{label}</div>;

  return (
    <MantineMenu
      {...otherProps}
      closeDelay={400}
      keepMounted
      loop={false}
      menuItemTabIndex={0}
      openDelay={100}
      shadow="md"
      trapFocus={false}
      trigger={trigger}
      withinPortal={false}
    >
      <MantineMenu.Target>{MenuTargetLabel}</MantineMenu.Target>
      <MantineMenu.Dropdown>{MenuItems}</MantineMenu.Dropdown>
    </MantineMenu>
  );
}
