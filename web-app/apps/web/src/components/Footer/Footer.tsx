import classes from './Footer.module.css';

import type { HTMLAttributes } from 'react';

import { ActionIcon, Container, Group, Stack, Text } from '@mantine/core';
import {
  IconBrandInstagram,
  IconBrandTwitter,
  IconBrandYoutube,
} from '@tabler/icons-react';
import clsx from 'clsx';

import { Link, Logo } from '#components';
import { COPYRIGHT_TEXT, FOOTER_LINKS } from '#constants';

type FooterProps = HTMLAttributes<HTMLDivElement>;

export function Footer({ className }: FooterProps) {
  const classNames = clsx(classes.footer, className);
  const groups = FOOTER_LINKS.map((group) => {
    const links = group.links.map((link) => (
      <div key={link.label}>
        <Link
          className={classes.link}
          href={link.href}
          prefetch={false}
          size="sm"
          underline="hover"
        >
          {link.label}
        </Link>
      </div>
    ));

    return (
      <Stack className={classes.wrapper} gap={0} key={group.label}>
        <Text className={classes.title}>{group.label}</Text>
        {links}
      </Stack>
    );
  });

  return (
    <footer className={classNames}>
      <Container className={classes.container}>
        <div className={classes.logo}>
          <Logo size={30} />
          <Text c="dimmed" className={classes.description} size="xs">
            Lorem ipsum dolor sit amet consectetur adipiscing elit.
          </Text>
        </div>
        <div className={classes.groups}>{groups}</div>
      </Container>
      <Container className={classes.afterFooter}>
        <Text c="dimmed" size="sm">
          &copy; {COPYRIGHT_TEXT}
        </Text>
        <Group
          className={classes.social}
          gap={0}
          justify="flex-end"
          wrap="nowrap"
        >
          <ActionIcon
            color="gray"
            size="lg"
            title="Follow on X (Formerly Twitter)"
            variant="subtle"
          >
            <IconBrandTwitter size={18} stroke={1.5} />
          </ActionIcon>
          <ActionIcon
            color="gray"
            size="lg"
            title="Follow on YouTube"
            variant="subtle"
          >
            <IconBrandYoutube size={18} stroke={1.5} />
          </ActionIcon>
          <ActionIcon
            color="gray"
            size="lg"
            title="Follow on Instagram"
            variant="subtle"
          >
            <IconBrandInstagram size={18} stroke={1.5} />
          </ActionIcon>
        </Group>
      </Container>
    </footer>
  );
}
