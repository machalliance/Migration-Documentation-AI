import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { Story } from '#components';

export default async function CollectionPage({
  params,
}: PageProps<'/collection/[[...slug]]'>) {
  const { slug: slugParts = [] } = await params;

  const slug = `/collection/${slugParts.join('/')}`;

  return (
    <Suspense fallback={<Loader type="dots" />}>
      <Story customProps={{}} slug={slug} />
    </Suspense>
  );
}
