import {
  Menu as MantineMenu,
  MenuDropdown as MantineMenuDropdown,
  MenuItem as MantineMenuItem,
  type MenuProps as MantineMenuProps,
  MenuTarget as MantineMenuTarget,
} from '@mantine/core';
import { forwardRef, type ReactNode } from 'react';

import type { NavItem } from './Header.interfaces';

interface HeaderMenuProps extends MantineMenuProps {
  items: NavItem[];
  label: ReactNode;
}

const HeaderMenuTargetLabel = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<'div'> & { label: ReactNode }
>(({ label, ...otherProps }, ref) => (
  <div {...otherProps} ref={ref}>
    {label}
  </div>
));

export function HeaderMenu({
  items,
  label,
  trigger = 'click-hover',
  ...otherProps
}: HeaderMenuProps) {
  const MenuItems = items.map((item) => (
    <MantineMenuItem key={item.label}>{item.label}</MantineMenuItem>
  ));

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
      <MantineMenuTarget>
        <HeaderMenuTargetLabel label={label} role="button" />
      </MantineMenuTarget>
      <MantineMenuDropdown>{MenuItems}</MantineMenuDropdown>
    </MantineMenu>
  );
}
