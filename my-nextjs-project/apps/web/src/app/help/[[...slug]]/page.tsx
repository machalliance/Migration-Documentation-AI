import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { Story } from '#components';

export default async function HelpPage({
  params,
}: PageProps<'/help/[[...slug]]'>) {
  const { slug = [] } = await params;

  const path = slug.join('/');

  console.log('HelpPage', slug, path);

  return (
    <Suspense fallback={<Loader type="dots" />}>
      <Story customProps={{ path }} slug="page" />
    </Suspense>
  );
}
