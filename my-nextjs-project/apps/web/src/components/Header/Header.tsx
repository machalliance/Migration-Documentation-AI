'use client';

import classes from './Header.module.css';

import type { HTMLAttributes } from 'react';

import { Burger, Container, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import clsx from 'clsx';

import { Logo } from '#components';

import { COMPANY_LINKS, HELP_LINKS, PRODUCT_LINKS } from '../constants';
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
                company: COMPANY_LINKS,
                help: HELP_LINKS,
                products: PRODUCT_LINKS,
              }}
            />

            <Burger
              hiddenFrom="sm"
              onClick={toggleDrawer}
              opened={drawerOpened}
            />
          </Group>
        </Container>
      </header>

      <HeaderMobileNavigation
        links={{
          company: COMPANY_LINKS,
          help: HELP_LINKS,
          products: PRODUCT_LINKS,
        }}
        onClose={closeDrawer}
        open={drawerOpened}
      />
    </>
  );
}
