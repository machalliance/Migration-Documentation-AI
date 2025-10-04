import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { Story } from '#components';

export default function DefaultPage() {
  return (
    <Suspense fallback={<Loader type="dots" />}>
      <Story slug="home" />
    </Suspense>
  );
}
