import type { TablerIcon } from '@tabler/icons-react';

export interface NavItem {
  description?: string;
  href: string;
  icon?: TablerIcon;
  label: string;
}
