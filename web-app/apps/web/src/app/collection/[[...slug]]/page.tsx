import { LoadingOverlay } from '@mantine/core';
import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, Story } from '#components';

export default async function CollectionPage({
  params,
}: PageProps<'/collection/[[...slug]]'>) {
  const { slug: slugParts = [] } = await params;

  const slug = `/collection/${slugParts.join('/')}`;

  console.log('CollectionPage', slug);

  return (
    <ErrorBoundary FallbackComponent={ErrorMessage}>
      <Suspense
        fallback={<LoadingOverlay loaderProps={{ type: 'bars' }} visible />}
      >
        <Story customProps={{}} slug={slug} />
      </Suspense>
    </ErrorBoundary>
  );
}
