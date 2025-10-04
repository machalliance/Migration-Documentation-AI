import {
  IconArticle,
  IconBabyCarriage,
  IconBriefcase,
  IconBuilding,
  IconCoin,
  IconMail,
  IconMan,
  IconRuler,
  IconShoppingCart,
  IconTruck,
  IconWoman,
} from '@tabler/icons-react';

export const COMPANY_LINKS = [
  { icon: IconBuilding, label: 'About', link: '/company/about' },
  { icon: IconBriefcase, label: 'Careers', link: '/company/careers' },
  { icon: IconArticle, label: 'Blog', link: '/company/blog' },
];

export const COMPANY_NAME = 'ACME';
export const COPYRIGHT_TEXT = `${new Date().getFullYear().toString()} ${COMPANY_NAME}. All rights reserved.`;

export const HELP_LINKS = [
  { icon: IconShoppingCart, label: 'Order Status', link: '/help/order-status' },
  {
    icon: IconTruck,
    label: 'Shipping & Returns',
    link: '/help/shipping-and-returns',
  },
  { icon: IconRuler, label: 'Size Guides', link: '/help/size-guides' },
  { icon: IconMail, label: 'Contact Us', link: '/help/contact-us' },
];

export const PRODUCT_LINKS = [
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    icon: IconWoman,
    label: 'Women',
    link: '/product/women',
  },
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    icon: IconMan,
    label: 'Men',
    link: '/product/men',
  },
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    icon: IconBabyCarriage,
    label: 'Kids',
    link: '/product/kids',
  },
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    icon: IconCoin,
    label: 'Sale',
    link: '/product/sale',
  },
];

export const FOOTER_LINKS = [
  {
    label: 'Products',
    links: PRODUCT_LINKS,
  },
  {
    label: 'Company',
    links: COMPANY_LINKS,
  },
  {
    label: 'Help',
    links: HELP_LINKS,
  },
];
