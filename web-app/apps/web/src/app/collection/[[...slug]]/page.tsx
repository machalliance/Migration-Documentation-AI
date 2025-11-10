import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, Loading, Story } from '#components';

export default async function CollectionPage({
  params,
}: PageProps<'/collection/[[...slug]]'>) {
  const { slug: slugParts = [] } = await params;

  const slug = `collection/${slugParts.join('/')}`;

  return (
    <ErrorBoundary FallbackComponent={ErrorMessage}>
      <Suspense fallback={<Loading />}>
        <Story slug={slug} />
      </Suspense>
    </ErrorBoundary>
  );
}
