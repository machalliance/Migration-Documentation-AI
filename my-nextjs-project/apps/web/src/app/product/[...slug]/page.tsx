import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { Story } from '#components';

export default async function ProductPage({
  params,
}: PageProps<'/product/[...slug]'>) {
  const { slug: slugParts = [] } = await params;

  const productId = slugParts.join('/');

  const slug = `/product/${productId}`;

  return (
    <Suspense fallback={<Loader type="dots" />}>
      <Story customProps={{ productId }} slug={slug} />
    </Suspense>
  );
}
