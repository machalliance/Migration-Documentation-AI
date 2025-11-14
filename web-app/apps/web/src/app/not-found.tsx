import { Title } from '@mantine/core';

import { Link } from '#components';

export default function NotFoundPage() {
  return (
    <>
      <Title>Not Found</Title>
      <p>Could not find the requested resource.</p>
      <Link href="/">Return Home</Link>
    </>
  );
}
