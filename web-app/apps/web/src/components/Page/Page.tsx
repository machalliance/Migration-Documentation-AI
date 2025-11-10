import type { ReactNode } from 'react';

import { Title } from '@mantine/core';

interface PageProps {
  body: ReactNode;
  title: ReactNode;
}

export function Page({ body, title, ...otherProps }: PageProps) {
  return (
    <div {...otherProps}>
      <Title>{title}</Title>
      {body}
    </div>
  );
}
