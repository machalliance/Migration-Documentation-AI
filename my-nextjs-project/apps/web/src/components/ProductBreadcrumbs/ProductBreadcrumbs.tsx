import {
  Breadcrumbs as MantineBreadcrumbs,
  type BreadcrumbsProps as MantineBreadcrumbsProps,
  Text,
} from '@mantine/core';

import { Link } from '../Link';

interface ProductBreadcrumbsProps
  extends Omit<MantineBreadcrumbsProps, 'children'> {
  ancestors: { href: string; title: string }[];
  item: { href?: string; title: string };
}

export function ProductBreadcrumbs({
  ancestors,
  item,
  ...otherProps
}: ProductBreadcrumbsProps) {
  return (
    <MantineBreadcrumbs {...otherProps}>
      {ancestors.map((item) => (
        <Link href={item.href} key={item.href} size="sm">
          {item.title}
        </Link>
      ))}
      <Text size="sm">{item.title}</Text>
    </MantineBreadcrumbs>
  );
}
