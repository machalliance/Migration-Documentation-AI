import classes from './Header.module.css';

import {
  ActionIcon,
  Box,
  Center,
  Divider,
  Drawer,
  Group,
  ScrollArea,
  useMantineTheme,
} from '@mantine/core';
import {
  IconChevronDown,
  IconShoppingBag,
  IconUser,
} from '@tabler/icons-react';

import { Link } from '#components';

import type { NavItem } from './Header.interfaces';

import { HeaderMenu } from './Header.Menu';

interface HeaderMobileNavigationProps {
  links: {
    collections: NavItem[];
    company: NavItem[];
    help: NavItem[];
  };
  onClose: () => void;
  open: boolean;
}

// TODO: Improve expanding/collapsing logic
// TODO: Verify it works on mobile devices
export function HeaderMobileNavigation({
  links,
  onClose,
  open,
}: HeaderMobileNavigationProps) {
  const theme = useMantineTheme();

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

        <Link className={classes.link} href="/" underline="never">
          Home
        </Link>
        <HeaderMenu
          classNames={{ dropdown: classes.mobileDropdown }}
          closeOnClickOutside
          hideDetached={false}
          items={links.collections}
          keepMounted
          label={
            <Link className={classes.link} href="#" underline="never">
              <Center inline>
                <Box component="span" mr={5}>
                  Collections
                </Box>
                <IconChevronDown color={theme.colors.accent[6]} size={16} />
              </Center>
            </Link>
          }
          offset={0}
          shadow="none"
          transitionProps={{
            duration: 0,
            timingFunction: 'linear',
            transition: 'scale-y',
          }}
          trigger="click"
          width="target"
        />
        <HeaderMenu
          classNames={{ dropdown: classes.mobileDropdown }}
          closeOnClickOutside
          hideDetached={false}
          items={links.company}
          keepMounted
          label={
            <Link className={classes.link} href="#" underline="never">
              <Center inline>
                <Box component="span" mr={5}>
                  Company
                </Box>
                <IconChevronDown color={theme.colors.accent[6]} size={16} />
              </Center>
            </Link>
          }
          offset={0}
          shadow="none"
          transitionProps={{
            duration: 0,
            timingFunction: 'linear',
            transition: 'scale-y',
          }}
          trigger="click"
          width="target"
        />
        <HeaderMenu
          classNames={{ dropdown: classes.mobileDropdown }}
          closeOnClickOutside
          hideDetached={false}
          items={links.help}
          keepMounted
          label={
            <Link className={classes.link} href="#" underline="never">
              <Center inline>
                <Box component="span" mr={5}>
                  Help
                </Box>
                <IconChevronDown color={theme.colors.accent[6]} size={16} />
              </Center>
            </Link>
          }
          offset={0}
          shadow="none"
          transitionProps={{
            duration: 0,
            timingFunction: 'linear',
            transition: 'scale-y',
          }}
          trigger="click"
          width="target"
        />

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
