import {
  IconArticle,
  IconBabyCarriage,
  IconBrandAsana,
  IconBriefcase,
  IconBuilding,
  IconMail,
  IconMan,
  IconRuler,
  IconShoppingCart,
  IconTruck,
  IconWoman,
} from '@tabler/icons-react';

export const ACCOUNT_LINKS = [
  { href: '#', label: 'Log In' },
  { href: '#', label: 'Create Account' },
];
export const CDN_BASE_URL = 'https://a.storyblok.com/f/287348870586574';
export const COLLECTION_LINKS = [
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    href: '/collection/women',
    icon: IconWoman,
    label: 'Women',
  },
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    href: '/collection/men',
    icon: IconMan,
    label: 'Men',
  },
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    href: '/collection/kids',
    icon: IconBabyCarriage,
    label: 'Kids',
  },
  {
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    href: '/collection/collaboration',
    icon: IconBrandAsana,
    label: 'Collaboration',
  },
];

export const COMPANY_LINKS = [
  { href: '/company/about', icon: IconBuilding, label: 'About' },
  { href: '/company/careers', icon: IconBriefcase, label: 'Careers' },
  { href: '/company/blog', icon: IconArticle, label: 'Blog' },
];

export const COMPANY_NAME = 'DeepShift';
export const COPYRIGHT_TEXT = `${new Date().getFullYear().toString()} ${COMPANY_NAME}. All rights reserved.`;

export const HELP_LINKS = [
  { href: '/help/order-status', icon: IconShoppingCart, label: 'Order Status' },
  {
    href: '/help/shipping-and-returns',
    icon: IconTruck,
    label: 'Shipping & Returns',
  },
  { href: '/help/size-guides', icon: IconRuler, label: 'Size Guides' },
  { href: '/help/contact-us', icon: IconMail, label: 'Contact Us' },
];
export const FOOTER_LINKS = [
  {
    label: 'Collections',
    links: COLLECTION_LINKS,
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
