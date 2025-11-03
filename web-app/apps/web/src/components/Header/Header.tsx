'use client';

import classes from './Header.module.css';

import type { HTMLAttributes } from 'react';

import { Burger, Container, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import clsx from 'clsx';

import { Logo } from '#components';
import {
  ACCOUNT_LINKS,
  COLLECTION_LINKS,
  COMPANY_LINKS,
  HELP_LINKS,
} from '#constants';

import { HeaderDesktopNavigation } from './Header.DesktopNavigation';
import { HeaderMobileNavigation } from './Header.MobileNavigation';

type HeaderProps = HTMLAttributes<HTMLDivElement>;

export function Header({ className }: HeaderProps) {
  const classNames = clsx(classes.header, className);

  const [drawerOpened, { close: closeDrawer, toggle: toggleDrawer }] =
    useDisclosure(false);

  return (
    <>
      <header className={classNames}>
        <Container py="md">
          <Group h="100%" justify="space-between">
            <Logo size={30} />

            <HeaderDesktopNavigation
              links={{
                account: ACCOUNT_LINKS,
                collections: COLLECTION_LINKS,
                company: COMPANY_LINKS,
                help: HELP_LINKS,
              }}
            />

            <Burger
              aria-label="Toggle navigation"
              hiddenFrom="sm"
              onClick={toggleDrawer}
              opened={drawerOpened}
            />
          </Group>
        </Container>
      </header>

      <HeaderMobileNavigation
        links={{
          collections: COLLECTION_LINKS,
          company: COMPANY_LINKS,
          help: HELP_LINKS,
        }}
        onClose={closeDrawer}
        open={drawerOpened}
      />
    </>
  );
}
