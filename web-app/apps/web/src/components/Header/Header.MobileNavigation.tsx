import classes from './Header.module.css';

import {
  ActionIcon,
  Divider,
  Drawer,
  Group,
  NavLink,
  ScrollArea,
} from '@mantine/core';
import {
  IconChevronRight,
  IconShoppingBag,
  IconUser,
} from '@tabler/icons-react';

import type { NavItem } from './Header.interfaces';

interface HeaderMobileNavigationProps {
  links: {
    collections: NavItem[];
    company: NavItem[];
    help: NavItem[];
  };
  onClose: () => void;
  open: boolean;
}

export function HeaderMobileNavigation({
  links,
  onClose,
  open,
}: HeaderMobileNavigationProps) {
  const CollectionNavLinks = links.collections.map((item) => (
    <NavLink key={item.label} label={item.label} />
  ));

  const CompanyNavLinks = links.company.map((item) => (
    <NavLink key={item.label} label={item.label} />
  ));

  const HelpNavLinks = links.help.map((item) => (
    <NavLink key={item.label} label={item.label} />
  ));

  return (
    <Drawer
      hiddenFrom="sm"
      onClose={onClose}
      opened={open}
      padding="md"
      size="100%"
      title="Navigation"
      zIndex="var(--mantine-z-index-max)"
    >
      <ScrollArea h="calc(100vh - 80px" mx="-md">
        <Divider my="sm" />

        <NavLink className={classes.link} href="/" label="Home" />
        <NavLink
          className={classes.link}
          href="/collection"
          label="Collections"
          rightSection={
            <IconChevronRight color="var(--mantine-color-accent-6)" size={16} />
          }
        >
          {CollectionNavLinks}
        </NavLink>
        <NavLink
          className={classes.link}
          href="/company"
          label="Company"
          rightSection={
            <IconChevronRight color="var(--mantine-color-accent-6)" size={16} />
          }
        >
          {CompanyNavLinks}
        </NavLink>
        <NavLink
          className={classes.link}
          href="/help"
          label="Help"
          rightSection={
            <IconChevronRight color="var(--mantine-color-accent-6)" size={16} />
          }
        >
          {HelpNavLinks}
        </NavLink>

        <Divider my="sm" />

        <Group grow justify="center" pb="xl" px="md">
          <ActionIcon aria-label="Open Account Menu" variant="outline">
            <IconUser />
          </ActionIcon>
          <ActionIcon aria-label="View Shopping Cart" variant="outline">
            <IconShoppingBag />
          </ActionIcon>
        </Group>
      </ScrollArea>
    </Drawer>
  );
}
