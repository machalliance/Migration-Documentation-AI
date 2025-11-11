import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, Loading, ProductDetailPage } from '#components';
import { fetchProduct } from '#lib';

export default async function ProductPage({
  params,
}: PageProps<'/product/[[...slug]]'>) {
  const { slug: slugParts = [] } = await params;

  const productId = slugParts.join('/');

  // TODO: Handle landing page
  if (!productId) {
    throw new Error('Product ID is required.');
  }

  const productPromise = fetchProduct(productId);

  return (
    <ErrorBoundary FallbackComponent={ErrorMessage}>
      <Suspense fallback={<Loading />}>
        <ProductDetailPage product={productPromise} />
      </Suspense>
    </ErrorBoundary>
  );
}
