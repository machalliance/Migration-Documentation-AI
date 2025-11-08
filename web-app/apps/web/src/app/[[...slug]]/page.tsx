import { Loader } from '@mantine/core';
import { Suspense } from 'react';

import { Story } from '#components';

export default async function Page({ params }: PageProps<'/[[...slug]]'>) {
  const { slug: slugParts = [] } = await params;

  const slug = slugParts.join('/') || 'home';

  if (slug.includes('module.css')) {
    return null;
  }

  return (
    <Suspense fallback={<Loader type="dots" />}>
      <Story slug={slug} />
    </Suspense>
  );
}
