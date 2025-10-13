import '@mantine/carousel/styles.css';
import '@mantine/core/styles.css';
import './globals.css';

import { Title } from '@mantine/core';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <>
      <Title>Not Found</Title>
      <p>Could not find the requested resource.</p>
      <Link href="/">Return Home</Link>
    </>
  );
}
