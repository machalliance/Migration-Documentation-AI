import type { TablerIcon } from '@tabler/icons-react';

export interface NavItem {
  description?: string;
  icon?: TablerIcon;
  label: string;
  link: string;
}
