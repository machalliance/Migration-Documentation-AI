import { ActionIcon, Menu } from '@mantine/core';
import { IconUser } from '@tabler/icons-react';
import { useState } from 'react';

export function HeaderAccountMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Menu
      onClose={() => {
        setIsMenuOpen(false);
      }}
      onOpen={() => {
        setIsMenuOpen(true);
      }}
      withinPortal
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
