import classes from './Header.module.css';

import {
  ActionIcon,
  Box,
  Center,
  Collapse,
  Divider,
  Drawer,
  Group,
  ScrollArea,
  UnstyledButton,
  useMantineTheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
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

export function HeaderMobileNavigation({
  links,
  onClose,
  open,
}: HeaderMobileNavigationProps) {
  const [collectionLinksOpened, { toggle: toggleCollectionLinks }] =
    useDisclosure(false);
  const [companyLinksOpened, { toggle: toggleCompanyLinks }] =
    useDisclosure(false);
  const [helpLinksOpened, { toggle: toggleHelpLinks }] = useDisclosure(false);
  const theme = useMantineTheme();

  return (
    <Drawer
      hiddenFrom="sm"
      onClose={onClose}
      opened={open}
      padding="md"
      size="100%"
      title="Navigation"
      zIndex={1000000}
    >
      <ScrollArea h="calc(100vh - 80px" mx="-md">
        <Divider my="sm" />

        <Link className={classes.link} href="/">
          Home
        </Link>
        <UnstyledButton
          className={classes.link}
          onClick={toggleCollectionLinks}
        >
          <Center inline>
            <Box component="span" mr={5}>
              Collections
            </Box>
            <IconChevronDown color={theme.colors.accent[6]} size={16} />
          </Center>
        </UnstyledButton>
        <Collapse in={collectionLinksOpened}>
          <HeaderMenu items={links.collections} />
        </Collapse>
        <UnstyledButton className={classes.link} onClick={toggleCompanyLinks}>
          <Center inline>
            <Box component="span" mr={5}>
              Company
            </Box>
            <IconChevronDown color={theme.colors.accent[6]} size={16} />
          </Center>
        </UnstyledButton>
        <Collapse in={companyLinksOpened}>
          <HeaderMenu items={links.company} />
        </Collapse>
        <UnstyledButton className={classes.link} onClick={toggleHelpLinks}>
          <Center inline>
            <Box component="span" mr={5}>
              Help
            </Box>
            <IconChevronDown color={theme.colors.accent[6]} size={16} />
          </Center>
        </UnstyledButton>
        <Collapse in={helpLinksOpened}>
          <HeaderMenu items={links.help} />
        </Collapse>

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
