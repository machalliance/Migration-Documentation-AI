import { ActionIcon, Menu } from '@mantine/core';
import { IconUser } from '@tabler/icons-react';

export function HeaderAccountMenu() {
  return (
    <Menu
      loop={false}
      menuItemTabIndex={0}
      trapFocus={false}
      trigger="hover"
      withinPortal={false}
    >
      <Menu.Target>
        <ActionIcon aria-label="Open Account Menu" variant="subtle">
          <IconUser />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item>Log In</Menu.Item>
        <Menu.Item>Create Account</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
