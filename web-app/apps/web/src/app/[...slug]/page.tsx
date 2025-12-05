import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, Loading, Story } from '#components';

export default async function DefaultPage({ params }: PageProps<'/[...slug]'>) {
  const { slug: slugParts = [] } = await params;

  const slug = slugParts.join('/');

  // FIX: This shouldn't be necessary
  if (slug.includes('module.css') || slug.includes('.well-known/')) {
    return null;
  }

  return (
    <ErrorBoundary FallbackComponent={ErrorMessage}>
      <Suspense fallback={<Loading />}>
        <Story slug={slug} />
      </Suspense>
    </ErrorBoundary>
  );
}
