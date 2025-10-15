'use client';

import classes from './Header.module.css';

import type { ComponentProps } from 'react';

import {
  ActionIcon,
  Box,
  Button,
  Center,
  Divider,
  Group,
  HoverCard,
  SimpleGrid,
  Text,
  ThemeIcon,
  UnstyledButton,
  useMantineTheme,
} from '@mantine/core';
import { IconChevronDown, IconShoppingBag } from '@tabler/icons-react';

import { Link } from '#components';

import type { NavItem } from './Header.interfaces';

import { HeaderAccountMenu } from './Header.AccountMenu';
import { HeaderMenu } from './Header.Menu';

const MegaMenuLink = (props: ComponentProps<typeof Link>) => {
  return <Link {...props} underline="never" />;
};

interface HeaderDesktopNavigationProps {
  links: {
    collections: NavItem[];
    company: NavItem[];
    help: NavItem[];
  };
}

export function HeaderDesktopNavigation({
  links,
}: HeaderDesktopNavigationProps) {
  const theme = useMantineTheme();

  const collectionLinks = links.collections.map((item) => (
    <UnstyledButton<typeof MegaMenuLink>
      className={classes.subLink}
      component={MegaMenuLink}
      href={item.href}
      key={item.label}
    >
      <Group align="flex-start" wrap="nowrap">
        {item.icon && (
          <ThemeIcon radius="md" size={34} variant="default">
            <item.icon color={theme.colors.accent[6]} size={22} />
          </ThemeIcon>
        )}
        <div>
          <Text c="black" fw={500} size="sm">
            {item.label}
          </Text>
          <Text c="dimmed" size="xs">
            {item.description}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  ));

  return (
    <>
      <Group gap="sm" h="100%" visibleFrom="sm">
        <Link className={classes.link} href="/" underline="never">
          Home
        </Link>
        <HoverCard
          position="bottom"
          radius="md"
          shadow="md"
          width={600}
          withinPortal
        >
          <HoverCard.Target>
            <Link className={classes.link} href="#" underline="never">
              <Center inline>
                <Box component="span" mr={5}>
                  Collections
                </Box>
                <IconChevronDown color={theme.colors.accent[6]} size={16} />
              </Center>
            </Link>
          </HoverCard.Target>

          <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
            <Group justify="space-between" px="md">
              <Text fw={500}>Collections</Text>
              <Link fz="xs" href="#">
                View all
              </Link>
            </Group>

            <Divider my="sm" />

            <SimpleGrid cols={2} spacing={0}>
              {collectionLinks}
            </SimpleGrid>

            <div className={classes.dropdownFooter}>
              <Group justify="space-between">
                <div>
                  <Text fw={500} fz="sm">
                    Lorem ipsum
                  </Text>
                  <Text c="dimmed" size="xs">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  </Text>
                </div>
                <Button variant="default">Adipisicing Elit</Button>
              </Group>
            </div>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard position="bottom" radius="md" shadow="md" withinPortal>
          <HoverCard.Target>
            <Link className={classes.link} href="#" underline="never">
              <Center inline>
                <Box component="span" mr={5}>
                  Company
                </Box>
                <IconChevronDown color={theme.colors.accent[6]} size={16} />
              </Center>
            </Link>
          </HoverCard.Target>

          <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
            <SimpleGrid cols={1} spacing={0}>
              <HeaderMenu items={links.company} />
            </SimpleGrid>
          </HoverCard.Dropdown>
        </HoverCard>
        <HoverCard position="bottom" radius="md" shadow="md" withinPortal>
          <HoverCard.Target>
            <Link className={classes.link} href="#" underline="never">
              <Center inline>
                <Box component="span" mr={5}>
                  Help
                </Box>
                <IconChevronDown color={theme.colors.accent[6]} size={16} />
              </Center>
            </Link>
          </HoverCard.Target>

          <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
            <SimpleGrid cols={1} spacing={0}>
              <HeaderMenu items={links.help} />
            </SimpleGrid>
          </HoverCard.Dropdown>
        </HoverCard>
      </Group>

      <Group visibleFrom="sm">
        <HeaderAccountMenu />
        <ActionIcon aria-label="View Shopping Cart" variant="subtle">
          <IconShoppingBag />
        </ActionIcon>
      </Group>
    </>
  );
}
