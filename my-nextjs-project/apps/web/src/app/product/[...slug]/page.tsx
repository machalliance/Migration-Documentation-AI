import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { ProductDetailPage } from '#components';

export default async function ProductPage({
  params,
}: PageProps<'/product/[...slug]'>) {
  const { slug: slugParts = [] } = await params;

  const productId = slugParts.join('/');

  return (
    <Suspense fallback={<Loader type="dots" />}>
      <ProductDetailPage customProps={{ productId }} />
    </Suspense>
  );
}
