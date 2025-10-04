import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { Story } from '#components';

export default async function ProductPage({
  params,
}: PageProps<'/product/[...slug]'>) {
  const { slug } = await params;

  const productId = slug.join('/');

  return (
    <Suspense fallback={<Loader type="dots" />}>
      <Story customProps={{ productId }} slug="product" />
    </Suspense>
  );
}
