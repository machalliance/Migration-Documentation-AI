import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { ErrorMessage, Loading, Story } from '#components';

export default function HomePage() {
  return (
    <ErrorBoundary FallbackComponent={ErrorMessage}>
      <Suspense fallback={<Loading />}>
        <Story slug="home" />
      </Suspense>
    </ErrorBoundary>
  );
}
