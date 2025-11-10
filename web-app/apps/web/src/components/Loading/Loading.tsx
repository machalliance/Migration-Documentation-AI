import type { ComponentProps } from 'react';

import { LoadingOverlay } from '@mantine/core';

type LoadingProps = ComponentProps<typeof LoadingOverlay>;

export function Loading({
  loaderProps = { type: 'bars' },
  visible = true,
}: LoadingProps) {
  return <LoadingOverlay loaderProps={loaderProps} visible={visible} />;
}
